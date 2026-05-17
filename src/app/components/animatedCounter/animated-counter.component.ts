import { Component, Input, type OnInit } from "@angular/core"

@Component({
  selector: "app-animated-counter",
  template: "{{ currentNumber }}",
  styles: [],
  standalone: false,
  animations: [],
  styleUrls: ['./animated-counter.component.scss'],
})
export class AnimatedCounterComponent implements OnInit {
  @Input() targetNumber: number | null = null;
  currentNumber: number | null = null;

  ngOnInit() {
    if (this.targetNumber !== null) {
      this.animateCounter();
    }
  }

  animateCounter() {
    const duration = 2000; // 2 seconds
    const steps = 60;
    if (this.targetNumber !== null) {
      if (this.currentNumber === null) {
        this.currentNumber = 0;
      }
      if (this.currentNumber < this.targetNumber) {
        const stepValue = this.targetNumber / steps;
        const stepDuration = duration / steps;
        const num = Number(stepDuration);
        const timer = setInterval(() => {
          if (this.currentNumber != null)
            this.currentNumber += Math.round(stepValue);
          if (this.currentNumber !== null && this.targetNumber!== null)
          if (this.currentNumber >= this.targetNumber) {
            this.currentNumber = this.targetNumber;
            clearInterval(timer);
          }
          
        }, parseInt(num.toString()));
      }
    }
  }
  // @Input() targetNumber : number | undefined | null= null;
  // currentNumber: number | undefined | null  = null

  // ngOnInit() {
  //   this.animateCounter()
  // }

  // animateCounter() {
  //   const duration = 2000 // 2 seconds
  //   const steps = 60
  //   if(this.targetNumber !== undefined && this.targetNumber !== null) {
  //     if(this.currentNumber !== undefined && this.currentNumber !== null)
  //     if (this.currentNumber < this.targetNumber) {

  //       const stepValue = this.targetNumber / steps
  //       const stepDuration = duration / steps

  //       const timer = setInterval(() => {
  //         if(this.currentNumber !== undefined && this.currentNumber !== null)
  //         this.currentNumber += stepValue
  //         if(this.targetNumber !== undefined && this.targetNumber !== null)
  //           if(this.currentNumber !== undefined && this.currentNumber !== null)
  //         if (this.currentNumber >= this.targetNumber) {
  //           this.currentNumber = this.targetNumber
  //           clearInterval(timer)
  //         }
  //       }, stepDuration)
  //       }
  //   }
  // }
}

