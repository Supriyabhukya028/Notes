import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';


@Component({
    selector: 'login',
    templateUrl: 'login.component.html'
})

export class LoginComponent implements OnInit {

    constructor(private authService: AuthService, private router: Router) {
    }

    ngOnInit() {
        //@ts-ignore
        google.accounts.id.initialize({
            client_id: "3726633513-rslt79kb7r5datfdpecoo4c8j3q4fvob.apps.googleusercontent.com",
            auto_select: false,
            callback: this.handleCredentialResponse.bind(this)
        });
        //@ts-ignore
        google.accounts.id.renderButton(
            document.getElementById("buttonDiv"),
            { theme: "outline", size: "large" }  // customization attributes
        );
    }

    handleCredentialResponse(response: any) {
        this.authService.setCredentials(response.credential);
        
    }
}