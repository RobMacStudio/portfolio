import { getProjectsWithStatus } from "@/lib/strapi";
import { ProjectsClient } from "./ProjectsClient";

export default async function ProjectsPage() {
  const { projects, status } = await getProjectsWithStatus();
  return <ProjectsClient strapiProjects={projects} status={status} />;
}
