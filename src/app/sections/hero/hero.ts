import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
})
export class Hero implements AfterViewInit, OnDestroy {

  /* Video */
  @ViewChild('bgVideo') videoRef!: ElementRef<HTMLVideoElement>

  private reverseInterval: any;
  private isReversing = false;
  private readonly speed = 0.5;

  ngAfterViewInit(): void {
    const video = this.videoRef.nativeElement;
    video.muted = true;
    video.playbackRate = this.speed;

    video.play().catch(() => {

    });
  }

  // Chamado continuamente enquanto o vídeo toca para frente
  onTimeUpdate(): void {
    const video = this.videoRef.nativeElement;
    
    // Quando faltar 0.1s para acabar, pausa e começa a voltar (reverse)
    if (!this.isReversing && video.duration && video.currentTime >= video.duration - 0.1) {
      this.startReverse(video);
    }
  }

  private startReverse(video: HTMLVideoElement): void {
    this.isReversing = true;
    video.pause();

    const fps = 30;
    const step = (1 / fps) * this.speed; // Mantém a mesma velocidade reduzida na volta

    this.reverseInterval = setInterval(() => {
      if (video.currentTime <= 0.1) {
        // Chegou no começo: limpa o intervalo e volta a tocar normal
        clearInterval(this.reverseInterval);
        this.isReversing = false;
        video.playbackRate = this.speed;
        video.play();
      } else {
        video.currentTime -= step;
      }
    }, 1000 / fps);
  }

  ngOnDestroy(): void {
    if (this.reverseInterval) {
      clearInterval(this.reverseInterval);
    }
  }


  /* Scroll Suave */
  scrollTo(sectionId: string): void {

    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth'});
    }
  }
}
