export const healthUpdateState= new class HealthUpdateState{
    private readonly playerIds=new Set<string>();
    begin(playerId:string):void{
        this.playerIds.add(playerId)
    }
    end(playerId:string):void{
        this.playerIds.delete(playerId)
    }
    has(playerId:string):boolean{
       return this.playerIds.has(playerId)
    }
}