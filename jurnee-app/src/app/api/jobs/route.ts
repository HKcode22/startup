import { NextResponse } from "next/server";
import { mockJobs } from "@/data/mockData";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("query")?.toLowerCase() ?? "";
  const location = url.searchParams.get("location")?.toLowerCase() ?? "";
  const companyFocus = url.searchParams.get("companyFocus") ?? "all";
  const mode = url.searchParams.get("mode") ?? "ai";

  const jobs = mockJobs.filter((job) => {
    const matchesQuery = job.title.toLowerCase().includes(query);
    const matchesLocation = job.location.toLowerCase().includes(location);
    const matchesCompany =
      companyFocus === "all" || job.companyFocus === companyFocus;
    return matchesQuery && matchesLocation && matchesCompany;
  });

  return NextResponse.json({
    jobs,
    meta: {
      mode,
      count: jobs.length,
    },
  });
}
