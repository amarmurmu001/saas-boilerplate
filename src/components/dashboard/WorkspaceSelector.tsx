import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { useAuth } from "../../lib/auth-context";

export default function WorkspaceSelector() {
  const { clerkId } = useAuth();

  const user = useQuery(
    api.users.getUserByClerkId,
    clerkId ? { clerkId } : "skip"
  );

  const workspaces = useQuery(
    api.workspaces.getWorkspacesByOwner,
    user ? { ownerId: user._id } : "skip"
  );

  const createWorkspace = useMutation(api.workspaces.createWorkspace);
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !user) return;

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    await createWorkspace({
      name: name.trim(),
      ownerId: user._id,
      slug,
    });

    setName("");
    setIsCreating(false);
  };

  if (workspaces === undefined) {
    return <div className="animate-pulse h-10 w-48 rounded-lg bg-gray-800"></div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <select className="rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white focus:border-blue-500 focus:outline-none">
          {workspaces.map((ws) => (
            <option key={ws._id} value={ws._id}>
              {ws.name}
            </option>
          ))}
        </select>
        <button
          onClick={() => setIsCreating(true)}
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
        >
          New Workspace
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Workspace name"
            className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => setIsCreating(false)}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}
