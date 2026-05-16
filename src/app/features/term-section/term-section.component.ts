import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule, JsonPipe,  } from '@angular/common';
import { DomSanitizer ,SafeHtml, Title} from '@angular/platform-browser';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { map } from 'rxjs';
import { TermsOfServiceService } from '@app/services/termsOfService.service';

@Component({
  selector: 'app-term-section',
  // imports: [CommonModule, MatCardModule,
  //   MatProgressSpinnerModule,
  //   MatExpansionModule],
  standalone: false,
  templateUrl: './term-section.component.html',
  styleUrl: './term-section.component.scss',
  providers:[TermsOfServiceService]
})
export class TermSectionComponent implements OnInit, AfterViewInit {
  constructor(
    public sanitizer: DomSanitizer,
    private title: Title,
    private _termService : TermsOfServiceService
  ){

  }
  @ViewChild('textDir') textDir!: ElementRef;
  public response!: any;
  public text!: string;
  public isLoading: boolean = true;
  public safeHtml: SafeHtml = '';
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.loadServicesAndSection();
    this.title.setTitle('قوانین و مقررات');
  }

  ngAfterViewInit(): void {
    // This ensures the view is initialized before we try to access ViewChild
    if (this.response) {
      this.updateTextContent();
    }
  }
  loadServicesAndSection(){
    let $this = this;
    this._termService.GetAllTermsOfServices().subscribe({
      next: (res) => {
        this.response = res;
        this.text = res.sections.map((x: any) => x.content).join('\n');
        this.safeHtml = this.sanitizer.bypassSecurityTrustHtml(
          res.sections.map((section: any) => section.content).join('')
        );

        // Use setTimeout to ensure change detection completes
        setTimeout(() => {
          this.updateTextContent();
        });
      },
      error: (err) => {
        console.error('Error loading terms:', err);
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  private updateTextContent() {
    if (this.textDir && this.textDir.nativeElement) {
      this.textDir.nativeElement.dir = 'rtl';
      this.textDir.nativeElement.innerText = this.text;
    }
  }



}
