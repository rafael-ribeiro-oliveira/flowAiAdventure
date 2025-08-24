// src/animations.js
import { trigger, state, style, transition, animate, keyframes, query, stagger, group } from '@angular/animations';

export const splashAnimations = [
  trigger('gradientShift', [
    transition('* => *', [
      animate('8s ease', keyframes([
        style({ 'background-position': '0% 50%', offset: 0 }),
        style({ 'background-position': '100% 50%', offset: 0.5 }),
        style({ 'background-position': '0% 50%', offset: 1 })
      ]))
    ])
  ]),

  trigger('logoFloat', [
    transition('* => *', [
      animate('6s ease-in-out', keyframes([
        style({ transform: 'translateY(0px)', offset: 0 }),
        style({ transform: 'translateY(-10px)', offset: 0.5 }),
        style({ transform: 'translateY(0px)', offset: 1 })
      ]))
    ])
  ]),

  trigger('fadeInScale', [
    transition(':enter', [
      style({ opacity: 0, transform: 'scale(0)' }),
      group([
        animate('1s 0.5s ease', style({ opacity: 1 })),
        animate('1s 0.5s ease', style({ transform: 'scale(1)' }))
      ])
    ])
  ]),

  trigger('slideInUp', [
    transition(':enter', [
      style({ transform: 'translateY(100px)', opacity: 0 }),
      animate('1s 1s ease', style({ transform: 'translateY(0)', opacity: 1 }))
    ])
  ])
];

export const onboardingAnimations = [
  trigger('slideTransition', [
    transition('* => *', [
      style({ transform: 'translateX({{ offset }}%)' }),
      animate('500ms cubic-bezier(0.4, 0, 0.2, 1)', style({ transform: 'translateX(0%)' }))
    ], { params: { offset: -100 } })
  ]),

  trigger('iconPulse', [
    transition('* => *', [
      animate('4s ease-in-out', keyframes([
        style({ transform: 'scale(1)', offset: 0 }),
        style({ transform: 'scale(1.1)', offset: 0.5 }),
        style({ transform: 'scale(1)', offset: 1 })
      ]))
    ])
  ]),

  trigger('buttonHover', [
    state('normal', style({ transform: 'translateY(0)' })),
    state('hover', style({ transform: 'translateY(-2px)' })),
    transition('normal <=> hover', animate('300ms ease'))
  ])
];

export const worldMapAnimations = [
  trigger('staggerCards', [
    transition('* => *', [
      query('.world-card', [
        style({ opacity: 0, transform: 'translateY(50px)' }),
        stagger(100, [
          animate('600ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
        ])
      ], { optional: true })
    ])
  ]),

  trigger('cardHover', [
    state('normal', style({ transform: 'translateY(0) scale(1)' })),
    state('hover', style({ transform: 'translateY(-8px) scale(1.02)' })),
    transition('normal <=> hover', animate('300ms cubic-bezier(0.4, 0, 0.2, 1)'))
  ]),

  trigger('iconRotate', [
    state('normal', style({ transform: 'scale(1) rotate(0deg)' })),
    state('hover', style({ transform: 'scale(1.1) rotate(5deg)' })),
    transition('normal <=> hover', animate('300ms ease'))
  ])
];

export const questAnimations = [
  trigger('questCardEnter', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(30px)' }),
      animate('600ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
    ])
  ]),

  trigger('progressBar', [
    transition('* => *', [
      animate('1s cubic-bezier(0.4, 0, 0.2, 1)')
    ])
  ]),

  trigger('xpNotification', [
    transition(':enter', [
      style({ 
        transform: 'translate(-50%, -50%) scale(0)', 
        opacity: 0 
      }),
      animate('2s ease', keyframes([
        style({ 
          transform: 'translate(-50%, -50%) scale(0)', 
          opacity: 0, 
          offset: 0 
        }),
        style({ 
          transform: 'translate(-50%, -50%) scale(1.2)', 
          opacity: 1, 
          offset: 0.2 
        }),
        style({ 
          transform: 'translate(-50%, -50%) scale(1)', 
          opacity: 1, 
          offset: 0.4 
        }),
        style({ 
          transform: 'translate(-50%, -50%) scale(1) translateY(0)', 
          opacity: 1, 
          offset: 0.8 
        }),
        style({ 
          transform: 'translate(-50%, -50%) scale(1) translateY(-50px)', 
          opacity: 0, 
          offset: 1 
        })
      ]))
    ])
  ]),

  trigger('completedGlow', [
    transition('* => *', [
      animate('2s ease', keyframes([
        style({ opacity: 0, offset: 0 }),
        style({ opacity: 1, offset: 0.5 }),
        style({ opacity: 0, offset: 1 })
      ]))
    ])
  ])
];

export const sharedAnimations = [
  trigger('fadeIn', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms ease', style({ opacity: 1 }))
    ])
  ]),

  trigger('scaleIn', [
    transition(':enter', [
      style({ transform: 'scale(0)', opacity: 0 }),
      animate('400ms ease', style({ transform: 'scale(1)', opacity: 1 }))
    ])
  ]),

  trigger('buttonPress', [
    state('normal', style({ transform: 'scale(1)' })),
    state('pressed', style({ transform: 'scale(0.95)' })),
    transition('normal => pressed', animate('100ms ease')),
    transition('pressed => normal', animate('200ms ease'))
  ])
];