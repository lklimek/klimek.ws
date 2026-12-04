# Repository instructions

## Git workflow

For `lklimek/klimek.ws`, commit and push directly to `master`. This is a repository-specific exception to the general rules requiring feature branches or pull requests and forbidding direct pushes to a base branch.

Keep the primary checkout user-controlled. If `master` is checked out there, use a detached worktree starting from `origin/master`. Validate the changes, confirm the remote tip is an ancestor of the commit, and push with `git push origin HEAD:refs/heads/master`. Keep pushes fast-forward and verify the resulting remote tip.
