/** @file moment-field-suggestions.service.ts @description 动态编辑字段候选：按内容流聚合历史话题、地点、设备与心情 */
import { Injectable } from '@nestjs/common'
import { EntityManager } from '@mikro-orm/postgresql'
import type { MomentKind } from '../../entities/moment.entity'

/** 单类候选上限；后台表单只用于快速选择，完整历史仍可通过管理列表搜索 */
const SUGGESTION_LIMIT = 50

interface SuggestionRow {
  value: string
}

const TOPIC_SQL = `
  select btrim(topic) as value, count(distinct moment.id)::int as count
  from moment
  cross join lateral jsonb_array_elements_text(topics) as topic
  where kind = ? and deleted_at is null and status <> 'draft' and btrim(topic) <> ''
  group by btrim(topic)
  order by count desc, value asc
  limit ${SUGGESTION_LIMIT}`

const SCALAR_SQL = (column: 'location' | 'device' | 'mood') => `
  select btrim(${column}) as value, count(distinct id)::int as count
  from moment
  where kind = ? and deleted_at is null and status <> 'draft'
    and ${column} is not null and btrim(${column}) <> ''
  group by btrim(${column})
  order by count desc, value asc
  limit ${SUGGESTION_LIMIT}`

export interface MomentFieldSuggestions {
  topics: string[]
  locations: string[]
  devices: string[]
  moods: string[]
}

@Injectable()
export class MomentFieldSuggestionsService {
  constructor(private readonly em: EntityManager) {}

  async list(kind: MomentKind = 'moment'): Promise<MomentFieldSuggestions> {
    const connection = this.em.getConnection()
    const params = [kind]
    const [topics, locations, devices, moods] = await Promise.all([
      connection.execute<SuggestionRow[]>(TOPIC_SQL, params),
      connection.execute<SuggestionRow[]>(SCALAR_SQL('location'), params),
      connection.execute<SuggestionRow[]>(SCALAR_SQL('device'), params),
      connection.execute<SuggestionRow[]>(SCALAR_SQL('mood'), params),
    ])
    return {
      topics: topics.map((row) => row.value),
      locations: locations.map((row) => row.value),
      devices: devices.map((row) => row.value),
      moods: moods.map((row) => row.value),
    }
  }
}
