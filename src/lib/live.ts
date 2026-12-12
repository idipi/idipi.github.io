type Push = { at: string; repo: string | null; url: string | null };

// With a token, /user/repos includes private repos; their names are not exposed.
export async function lastPush(user: string): Promise<Push | null> {
  const token = process.env.GH_ACTIVITY_TOKEN;
  const url = token
    ? "https://api.github.com/user/repos?sort=pushed&per_page=1&affiliation=owner"
    : `https://api.github.com/users/${user}/repos?sort=pushed&per_page=1`;
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
    if (!res.ok) return null;
    const [repo] = await res.json();
    if (!repo) return null;
    return {
      at: repo.pushed_at,
      repo: repo.private ? null : repo.name,
      url: repo.private ? null : repo.html_url,
    };
  } catch {
    return null;
  }
}

type Repo = {
  name: string;
  url: string;
  description: string | null;
  stars: number;
};

export async function repoInfo(fullName: string): Promise<Repo | null> {
  const token = process.env.GH_ACTIVITY_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
    if (!res.ok) return null;
    const r = await res.json();
    return {
      name: r.full_name,
      url: r.html_url,
      description: r.description,
      stars: r.stargazers_count,
    };
  } catch {
    return null;
  }
}
