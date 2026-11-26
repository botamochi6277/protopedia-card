
// ProtoPedia API Ver 2.0 (prototype/list) result item
type PrototypeRawData = {
  prototypeNm: string,
  status: number,
  summary?: string,
  users?: string, // pipe-separated, "name@id"
  teamNm?: string,
  materials?: string, // pipe-separated
  tags?: string, // pipe-separated
  awards?: string, // pipe-separated, absent when no award
  id: number,
  mainUrl: string, // main image url
  createDate: string, // "YYYY-MM-DD HH:MM:SS.S" (JST)
  releaseDate?: string,
  updateDate: string,
  freeComment?: string,
  systemDescription?: string,
  goodCount: number,
  viewCount: number,
}

type PrototypeListResponse = {
  count: number,
  results?: PrototypeRawData[],
}

type PrototypeData = {
  name: string,
  summary: string,
  developing_status: number,
  developer: string,
  team: string,
  tags: string[],
  materials: string[],
  awards: string[],
  prototype_id: number,
  main_img: string,
  create_at: string,
  release_at: string,
  update_at: string,
  free_comment: string, // markdown text
  system_description: string, // markdown text
  system_image: string,
  good_count: number,
  view_count: number,

}


// viewing rules of the exhibit; not in the API, set by hand in the drawer
type ViewingRules = {
  visible: boolean, // show the viewing rules
  photo: boolean, // photographing is OK
  video: boolean, // video recording is OK
  touch: "ok" | "ask" | "ng", // touching (for exhibits to look at): OK / ask staff / NG
  try: "ok" | "ask" | "ng", // trying (for exhibits to experience): OK / ask staff / NG
  sns: boolean, // sharing on SNS is OK
}

type NotificationItem = {
  status: number
  msg: string
}

type CraftMaterialItem = {
  material: string
  icon: string
}