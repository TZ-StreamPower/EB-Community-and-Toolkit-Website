# EB · Claude Code 与 Codex 并行约定

先读 CONTRIBUTING.md、docs/TASKS.md、.github/CODEOWNERS 和 [本轮交接](handoff/CLAUDE-TOOLKIT.md)。人类文件负责人优先。Tony 管页面框架和插画映射，James 管 Toolkit、数据与 Resource Hub。跨负责人工作先约定交接范围。

| 分支 | 唯一写入者 | 默认范围 |
| --- | --- | --- |
| codex/任务 | Codex | docs/peer-review-*、docs/EB-Toolkit-Review-*、docs/codex/、handoff/references/m6_2156_jugendstil-layout/、handoff/CLAUDE-TOOLKIT.md、AGENTS.md、CLAUDE.md、handoff/check-scope.sh |
| claude/任务 | Claude Code | 已认领的 src/ 和 public/illustrations/、docs/claude/ |

1. git fetch origin，查看开放 PR 的 Files changed 和认领清单。各自从同一最新 origin/main 建独立 worktree，例如 git worktree add -b claude/story-001 ../eb-story origin/main。每任务独立目录和分支，不复用对方的工作区。
2. 动手前在任务或草稿 PR 写明 owner、基线 SHA、预计文件、依赖和验收。一个文件同一时间一个写入者。共享样式、路由、store、插画映射和锁文件串行处理。冲突时先做无依赖部分。转交须原作者记录最后 SHA、剩余任务与释放路径，接手方同步后另开分支。范围外工作按团队流程单独提 PR。
3. 只暂存本任务文件。提交后、推送前执行 bash handoff/check-scope.sh origin/main origin/另一活动分支，可追加更多分支。无并行任务时仅传 origin/main。脚本检查已提交差异，未推送的认领依靠第 2 步。此检查为本地约定，未配置远端强制保护。
4. 推送自己的分支，PR 指向 main。合并前重新 fetch，合入最新基线后复查范围与构建。相同路径由负责人逐段核对，禁止强推、整文件覆盖或重置他人修改。另一位组员复核后按 CONTRIBUTING.md 窗口合并。部署由指定维护者执行，agent 不直接推 main 或 gh-pages。
