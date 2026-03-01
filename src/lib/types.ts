export interface Set {
  id: number;
  name: string;
  created_at: string;
  block_count?: number;
}

export interface Block {
  id: number;
  set_id: number;
  type: string;
  content: string;
  display_order: number;
}

export interface ParsedBlock {
  type: string;
  content: string;
  display_order: number;
}
