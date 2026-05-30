import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { HttpClient} from "@angular/common/http";

@Injectable()

export class MounsterServices {
    private API_SERVE = "https://digimon-api.vercel.app/api/digimon";

    constructor(public http: HttpClient){

    }

    public getMounsters(): Observable<any>{
        return this.http.get(this.API_SERVE);
    }
}
