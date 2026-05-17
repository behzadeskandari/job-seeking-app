import { Component, Input, OnInit } from "@angular/core"
import { Router } from '@angular/router';
import { AuthService } from "@app/core/services/auth.service";
import { Role } from '@app/models/role.model';
@Component({
  selector: "app-footer",
  templateUrl:  './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone:false,
})
export class FooterComponent implements OnInit {
  @Input() isDesktop = false
  @Input() logo = ""
  showMoreExpanded = false;
  @Input() isloggedIn =false
  isStaff:boolean = false;
  isUser: boolean = false;
  constructor(private router: Router,private AuthService:AuthService) {}

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.isloggedIn = this.AuthService.isLoggedIn();
     this.AuthService.isLoggedIn$.subscribe((loggedIn) => {
        this.isloggedIn = loggedIn;
        this.loadRoles();
     });
  }
  loadRoles(){
      debugger
      let role = this.AuthService.getRole()
      if(role == Role.Staff){
        this.isStaff = true;
        this.isUser = false;
      }
      if(role == Role.User){
        this.isUser = true;
        this.isStaff = false;
      }
    }
  toggleShowMore(): void {
    this.showMoreExpanded = !this.showMoreExpanded;
    // You could implement logic to show/hide additional content
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}

