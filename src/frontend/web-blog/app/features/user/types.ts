/** @file types.ts @description 管理员账号类型：列表项只暴露登录名、时间与活动会话，不包含密码哈希 */
export interface AdminUserSummary {
  id: string
  username: string
  createdAt: string
  lastLoginAt?: string
  activeSessions: number
  isSelf: boolean
}

export interface AdminUserPage {
  items: AdminUserSummary[]
  total: number
  page: number
  pageSize: number
}

export interface CreateAdminUserInput {
  username: string
  password: string
}

export interface UpdateAdminUserInput {
  username?: string
  password?: string
}
