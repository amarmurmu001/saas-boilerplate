import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuth } from "../../lib/auth-context";

export default function ProjectsList() {
  const { clerkId } = useAuth();

  const user = useQuery(
    api.users.getUserByClerkId,
    clerkId ? { clerkId } : "skip"
  );

  const workspaces = useQuery(
    api.workspaces.getWorkspacesByOwner,
    user ? { ownerId: user._id } : "skip"
  );

  const workspaceId = workspaces?.[0]?._id;

  const projects = useQuery(
    api.projects.getProjectsByWorkspace,
    workspaceId ? { workspaceId } : "skip"
  );

  if (projects === undefined) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-1/3 rounded bg-gray-800"></div>
          <div className="h-3 w-1/2 rounded bg-gray-800"></div>
        </div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
        <p className="text-sm text-gray-400">No projects yet. Create a workspace and start adding projects.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <div
          key={project._id}
          className="rounded-xl border border-gray-800 bg-gray-900 p-6 transition-colors hover:border-gray-700"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              {project.description && (
                <p className="mt-1 text-sm text-gray-400">{project.description}</p>
              )}
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Created {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
