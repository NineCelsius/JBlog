### 升级说明

- 含一项数据库迁移：新增 `flash_type_definition` 类型字典，`flash_note.type` 由枚举改为文本并默认 `memo`；升级时写入灵感、待办、随记三个内置类型。
- 内容包升到 v24，开始导出与迁入自定义闪念类型；仍接受 v1–v23，旧包不能携带 `flashTypes`。

### 新增

- 管理后台「闪念管理」增加「新建类型」，可自定义闪念类型；前台筛选、编辑器与闪念卡片都会使用新类型。
- 公开接口 `GET /api/v1/flashes/types` 与后台 `GET/POST /api/v1/admin/flashes/types` 提供类型字典和新建入口。
