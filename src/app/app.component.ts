import { Component } from '@angular/core';
import { MounsterServices } from './services/mounsters.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  mounsters: any;

  constructor(public mounster: MounsterServices){
    
  }

  ngOnInit () {
    this.mounster.getMounsters().subscribe
    (
      (r) => {this.mounsters = r; console.log(r);},
      (e) => {console.log(e)}
    )
  }
}
