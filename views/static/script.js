
$('.banner').slick({
  dots: true,
  infinite: true,
  speed: 300,
  slidesToShow: 1,
  autoplay:true,
  adaptiveHeight: true
});

gsap.registerPlugin(ScrollTrigger);

gsap.from('.heading',{
  y: 500,
  duration:2,
  stagger: 0.12,
  ease:'power.out',
  scrollTrigger:{
    trigger: '.page2',
    start: 'top 40%',   
    end: 'top 30%',     
    scrub: true,
  }
});


gsap.from('.image_grid .img_box',{
  y: 500,
  duration:3,
  delay:1,
  stagger: 0.12,
  ease:'power.out',
  scrollTrigger:{
    trigger: '.page3',
    start: 'top 40%',   
    end: 'top 30%',     
    scrub: 1,
  }
});

gsap.from('.story',{
    y:500,
    stagger:0.12,
    scrollTrigger:{
      trigger:'.page5',
      scrub:1,
      start:'top 40%',
      end:'top 50%',
      markers:true
    }
})