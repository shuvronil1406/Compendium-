import "server-only";
import { unstable_cache } from "next/cache";
import snapshot from "@/data/activitySnapshot.json";

export type ActivityDay = { date: string; count: number };
export type ActivitySource = "live" | "snapshot";

export type GithubActivity = {
  login: string;
  total: number;
  days: ActivityDay[];
  lastUpdated: string | null;
  source: ActivitySource;
};

export type LeetcodeActivity = {
  username: string;
  total: number;
  solved: number;
  streak: number;
  activeDays: number;
  days: ActivityDay[];
  lastUpdated: string | null;
  source: ActivitySource;
};

const DAYS = 365;

function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function lastYearDates(): string[] {
  const today = new Date();
  const dates: string[] = [];
  for (let i = DAYS - 1; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(toDateKey(date));
  }
  return dates;
}

/** Fill missing days with zero so the heatmap always has a stable 365-day grid. */
function fillYear(days: ActivityDay[]): ActivityDay[] {
  const byDate = new Map(days.map((day) => [day.date, day.count]));
  return lastYearDates().map((date) => ({ date, count: byDate.get(date) ?? 0 }));
}

export function computeStreaks(days: ActivityDay[]): {
  current: number;
  longest: number;
} {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    if (day.count > 0) {
      run += 1;
      longest = Math.max(longest, run);
    } else {
      run = 0;
    }
  }

  let current = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) current += 1;
    else break;
  }

  return { current, longest };
}

function snapshotGithub(): GithubActivity {
  return {
    login: snapshot.github.login,
    total: snapshot.github.total,
    days: fillYear(snapshot.github.days as ActivityDay[]),
    lastUpdated: snapshot.github.lastUpdated ?? null,
    source: "snapshot",
  };
}

function snapshotLeetcode(): LeetcodeActivity {
  return {
    username: snapshot.leetcode.username,
    total: snapshot.leetcode.total,
    solved: snapshot.leetcode.solved,
    streak: snapshot.leetcode.streak,
    activeDays: snapshot.leetcode.activeDays,
    days: fillYear(snapshot.leetcode.days as ActivityDay[]),
    lastUpdated: snapshot.leetcode.lastUpdated ?? null,
    source: "snapshot",
  };
}

const GITHUB_QUERY = `
  query Activity($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

async function fetchGithubActivity(): Promise<GithubActivity> {
  const token = process.env.GITHUB_TOKEN;
  const login = process.env.GITHUB_USERNAME ?? snapshot.github.login;
  if (!token) return snapshotGithub();

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: GITHUB_QUERY, variables: { login } }),
    });
    if (!response.ok) throw new Error(`GitHub ${response.status}`);

    const json = (await response.json()) as {
      data?: {
        user?: {
          contributionsCollection: {
            contributionCalendar: {
              totalContributions: number;
              weeks: {
                contributionDays: { date: string; contributionCount: number }[];
              }[];
            };
          };
        };
      };
      errors?: { message: string }[];
    };
    if (json.errors?.length) throw new Error(json.errors[0].message);
    const calendar = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!calendar) throw new Error("No GitHub calendar in response");

    const days = calendar.weeks
      .flatMap((week) => week.contributionDays)
      .map((day) => ({ date: day.date, count: day.contributionCount }));

    return {
      login,
      total: calendar.totalContributions,
      days: fillYear(days),
      lastUpdated: new Date().toISOString(),
      source: "live",
    };
  } catch {
    // Never let a failed API call break the page.
    return snapshotGithub();
  }
}

const LEETCODE_QUERY = `
  query userCalendar($username: String!) {
    matchedUser(username: $username) {
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

async function fetchLeetcodeActivity(): Promise<LeetcodeActivity> {
  const username = process.env.LEETCODE_USERNAME;
  if (!username) return snapshotLeetcode();

  try {
    // Unofficial endpoint: LeetCode has no public API and this schema can change.
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // LeetCode's WAF rejects requests with a missing or default Node user agent.
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        Referer: `https://leetcode.com/u/${username}/`,
        Origin: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
    });
    if (!response.ok) throw new Error(`LeetCode ${response.status}`);

    const json = (await response.json()) as {
      data?: {
        matchedUser?: {
          userCalendar?: {
            streak: number;
            totalActiveDays: number;
            submissionCalendar: string;
          };
          submitStats?: {
            acSubmissionNum: { difficulty: string; count: number }[];
          };
        };
      };
    };
    const user = json.data?.matchedUser;
    if (!user?.userCalendar) throw new Error("No LeetCode calendar in response");

    const calendar = JSON.parse(user.userCalendar.submissionCalendar) as Record<
      string,
      number
    >;
    const days = Object.entries(calendar).map(([timestamp, count]) => ({
      date: new Date(Number(timestamp) * 1000).toISOString().slice(0, 10),
      count,
    }));
    const solved =
      user.submitStats?.acSubmissionNum.find(
        (entry) => entry.difficulty === "All",
      )?.count ?? 0;

    return {
      username,
      total: days.reduce((sum, day) => sum + day.count, 0),
      solved,
      streak: user.userCalendar.streak,
      activeDays: user.userCalendar.totalActiveDays,
      days: fillYear(days),
      lastUpdated: new Date().toISOString(),
      source: "live",
    };
  } catch {
    // Unofficial API: degrade to the committed snapshot instead of crashing.
    return snapshotLeetcode();
  }
}

/**
 * Production uses the Next data cache. Development always re-fetches so a new
 * .env value or snapshot is visible on the next reload instead of an hour later.
 */
const cacheInProduction = process.env.NODE_ENV === "production";

/** Cached for one hour in production. The GitHub token stays on the server. */
export const getGithubActivity = cacheInProduction
  ? unstable_cache(
      fetchGithubActivity,
      [
        "github-activity",
        process.env.GITHUB_USERNAME ?? snapshot.github.login,
        process.env.GITHUB_TOKEN ? "authenticated" : "anonymous",
      ],
      { revalidate: 3600 },
    )
  : fetchGithubActivity;

/** Cached for six hours in production. */
export const getLeetcodeActivity = cacheInProduction
  ? unstable_cache(
      fetchLeetcodeActivity,
      [
        "leetcode-activity",
        process.env.LEETCODE_USERNAME ?? snapshot.leetcode.username,
      ],
      { revalidate: 21600 },
    )
  : fetchLeetcodeActivity;
