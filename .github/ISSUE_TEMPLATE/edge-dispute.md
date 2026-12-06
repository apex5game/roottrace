---
name: 先修边争议讨论 (Prerequisite Edge Dispute)
about: 对某条先修边是否存在、方向是否正确、应定为 hard 还是 soft 发起教学讨论
title: "[先修边讨论] from_id -> to_id (hard / soft)"
labels: ["edge-dispute"]
---

### 争议先修边
- **前置点 (`from`)**：
- **后续点 (`to`)**：
- **当前强度 (`strength`)**：`hard` / `soft`
- **当前入库理由 (`reason`)**：

### 教学实践依据与调整建议
- [ ] 建议将 `hard` 降级为 `soft`（不掌握前置点仍可在课堂中绕行学会后续点）
- [ ] 建议将 `soft` 升级为 `hard`（不掌握前置点则后续点完全无法推进）
- [ ] 建议删除该边（可通过中间节点传递覆盖，或无直接依赖）
- [ ] 建议补充一条缺失的先修边

### 一线课堂观察说明
> 按项目规范：若多位教师对 `hard / soft` 无法达成一致，默认降为 `soft` 并写入 `dispute_note` 字段备查。
