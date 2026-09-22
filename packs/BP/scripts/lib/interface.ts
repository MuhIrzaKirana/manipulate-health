import { RawMessage } from "@minecraft/server"

export interface NotifyOptions {
    type?:NotifyType
    sounds?:string
}
export interface HealthSettings{
    showIcon:boolean,
    scalableHeal:boolean,
    healthAmount:number
}
export type NotifyType = "chat"|"action_bar"
export type Message=string|RawMessage