/* ============ THE WEEK: which part of which day belongs to the story ============ */
/* where the "use something" steps are, for the goal light */
const INTPOS={door:['home',-302.6,10.9,0],desk:['office',526.6,21,0],lift:['office',497.7,12,0],train:['station',734,4.4,0],reg:['con',-105.2,53.4,0],seat:['con',-5,-79.5,2.75],reception:['con',-218.4,22.5,0],bed:['f13',273.6,14.2,0],booth:['con',14.3,31.2,0],mothbox:['under',1020.2,-7.6,0]};
/* The prologue: a Friday, two weeks before */
beat('p_morning',{adv:1,t:'Morning',steps:[
 {auto:1,sc:'p_wake',t:'Morning'},
 {who:'ellie',sc:'p_bakery',t:'Breakfast at Proof, downstairs',lbl:'Morning, Ellie'},
 {int:'door',sc:'p_door',t:'Off to work: the bakery\'s front door',lbl:'Head to work'}]});
beat('p_work',{adv:1,t:'Work',steps:[
 {auto:1,sc:'p_office',t:'Work'},
 {int:'desk',sc:'p_queue',t:'Clear the helpdesk queue at your desk'},
 {who:'gary',sc:'p_gary',t:'Gary from Accounts is waving at you',lbl:'See what Gary wants'}]});
beat('p_after',{adv:1,t:'Linda\'s parcel',steps:[
 {who:'linda',sc:'p_parcel',t:'Linda wants you in her office. She has a parcel she doesn\'t understand',lbl:'See what Linda wants'},
 {int:'lift',sc:'p_lift',t:'Home time: the lifts',lbl:'Go home'}]});
beat('p_evening',{adv:1,t:'Evening',auto:1,sc:'p_home'});
beat('p_night',{adv:'day',t:'3:04 AM',auto:1,sc:'p_night'});
/* Day 1: Monday. Home, the station, the train, the con, and Pam */
beat('d1_home',{adv:1,t:'Morning',steps:[
 {auto:1,sc:'d1_wake',t:'Pack for the con'},
 {who:'ellie',sc:'d1_ellie',t:'Say goodbye to Ellie at Proof, downstairs',lbl:'Say goodbye to Ellie'},
 {int:'door',sc:'d1_leave',t:'Time to go: the bakery\'s front door',lbl:'Leave for the station'}]});
beat('d1_station',{adv:1,t:'Central Station',steps:[
 {auto:1,sc:'d1_concourse',t:'Central Station'},
 {who:'pia',sc:'d1_pia',t:'Someone on the concourse is playing a tune you can\'t walk past',lbl:'Listen to the violinist'}]});
beat('d1_train',{adv:1,t:'The train',steps:[{int:'train',dest:'con',sc:'d1_board',t:'Board the 16:12 at Platform 4'},{who:'astrid',sc:'d1_train',t:'Find a seat: there\'s one free at a table in Coach B',lbl:'Sit down opposite her'}]});
beat('d1_arrival',{adv:1,t:'Arrival',steps:[
 {auto:1,sc:'d1_doors',t:'Into the convention centre'},
 {int:'reg',sc:'d1_badge',t:'Pick up your badge at Registration, on the Foyer\'s west wall'},
 {int:'seat',sc:'d1_ceremony',t:'The opening ceremony: your seat in Hall A is lit up'},
 {int:'reception',sc:'d1_checkin',t:'Check in at the Halcyon: the Link off the Foyer, then the Promenade to reception'},
 {int:'bed',sc:'d1_room',t:'Drop your bag in Room 1337: the hotel lifts, 13th floor',lbl:'Drop your bag'}]});
beat('d1_bar',{adv:1,t:'The bar, 9:40',steps:[
 {who:'bea',sc:'d1_bar',t:'The Day 1 social: the Hotel Bar, off the Promenade',lbl:'Order a drink'},
 {who:'pam',sc:'d1_pam',t:'The woman with the moth brooch is at the corner table',lbl:'Sit down with Pam'}]});
/* Day 2: Tuesday. Misadventure */
beat('d2_sirens',{t:'Sirens',steps:[{auto:1,sc:'d2_wake',t:'Sirens'},{w:'garden',sc:'d2_sirens',t:'Something has happened in the hotel garden'}]});
beat('d2_wren',{t:'The lifeguard',steps:[{auto:1,sc:'d2_note',t:'A note under your door'},{w:'pool',sc:'d2_wren',t:'"Pool. Midday." The hotel pool, Level 2'}]});
beat('d2_badge',{t:'Your badge',w:'badgelab',sc:'d2_badge'});
beat('d2_tribute',{t:'Victor Hale\'s tribute: the Lumen Lounge, hotel mezzanine',w:'lumenlounge',sc:'d2_tribute'});
beat('d2_booth',{adv:'day',t:'Midnight: the booth',steps:[{int:'booth',sc:'d2_booth',t:'Midnight. The Confessional, on the Ring\'s south side',lbl:'Pick up the phone'}]});
/* Day 3: Wednesday */
beat('d3_ellie',{t:'Ellie\'s train gets in: the hotel lobby',w:'lobby',sc:'d3_ellie'});
beat('d3_memorial',{t:'Pam\'s memorial, Hall A, noon',w:'hallA',sc:'d3_memorial'});
beat('d3_hart',{t:'DS Hart wants your statement: the hotel meeting rooms',w:'meeting',sc:'d3_hart'});
beat('d3_marge',{t:'Marge has asked for you in Con Ops',w:'conops',sc:'d3_marge'});
beat('d3_wren',{t:'Wren: the pool, now',w:'pool',sc:'d3_wren'});
beat('d3_tail',{t:'Someone is following you',auto:1,sc:'d3_tail'});
beat('d3_noor',{t:'A lawyer has left a note: the hotel library',w:'library',sc:'d3_noor'});
beat('d3_roof',{t:'The roof, where she fell: up the 13th floor\'s housekeeping stairs',w:'plantdeck',ws:['roof','plantdeck'],sc:'d3_roof'});
/* Day 4: Thursday */
beat('d4_part2',{t:'Part Two',steps:[{auto:1,sc:'d4_part2',t:'Your phone'},{w:'badgelab',sc:'d4_tilly',t:'Tilly: the Badge Lab'}]});
beat('d4_noc',{t:'The con network is locked down: the NOC, under the con (hotel lifts to B, then the car park)',w:'noc',sc:'d4_noc'});
beat('d4_linda',{t:'Someone you know is in the hotel bar',w:'bar',sc:'d4_linda'});
beat('d4_call',{adv:1,t:'Ellie is calling',auto:1,sc:'d4_call'});
beat('d4_under',{t:'Meet Mira: the plant room, hotel basement',w:'plant',sc:'d4_under'});
/* Day 5: Friday. Proof */
beat('d5_home',{adv:1,t:'Home',steps:[
 {w:'lobby',sc:'d5_lobby',t:'Linda is waiting in the hotel lobby'},
 {int:'train',dest:'home',sc:'d5_board',t:'The 08:22 to Linden Street, Platform 4'},
 {who:'linda',sc:'d5_ride',t:'Linda has found a table in Coach B',lbl:'Sit with Linda'},
 {w:'bakery',sc:'d5_proof',t:'Proof'}]});
beat('d5_part3',{t:'Part Three',auto:1,sc:'d5_part3'});
beat('d5_frame',{t:'Your phone',auto:1,sc:'d5_frame'});
beat('d5_offer',{t:'Victor Hale has asked you to dinner: The Grill, in the hotel',w:'grill',sc:'d5_offer'});
/* Day 6: Saturday */
beat('d6_hiding',{t:'Where you slept',auto:1,sc:'d6_hiding'});
beat('d6_finals',{t:'The CTF finals: Hall A, noon',w:'hallA',sc:'d6_finals'});
beat('d6_booth',{t:'Your shift on the Lumen booth: the Foyer',w:'foyer',sc:'d6_booth'});
beat('d6_inside',{t:'Victor is expecting you: Suite 1313',w:'corridor',sc:'d6_inside'});
beat('d6_wake',{t:'Pam\'s wake: the Grand Ballroom',w:'ballroom',sc:'d6_wake'});
beat('d6_council',{adv:1,t:'Everyone you trust: the hotel library, after hours',w:'library',sc:'d6_council'});
beat('d6_lift',{t:'Nyx: Room 1308, the 13th floor',w:'corridor',sc:'d6_lift'});
/* Day 7: Sunday */
beat('d7_positions',{t:'Positions',auto:1,sc:'d7_positions'});
beat('d7_arrest',{t:'A knock',auto:1,sc:'d7_arrest'});
beat('d7_owen',{adv:1,t:'Owen has found the Undercroft',steps:[{auto:1,sc:'d7_call',t:'Your phone'},{w:'undercroft',sc:'d7_owen',t:'The Undercroft: the old door in the plant room, hotel basement'}]});
beat('d7_box',{adv:1,t:'15:40: the Mothbox',w:'undercroft',sc:'d7_box'});
beat('d7_stage',{adv:1,t:'The closing keynote: Hall A, 4 PM',w:'hallA',ws:['hallA','backstage'],sc:'d7_stage'});
beat('d7_roof',{adv:1,t:'The roof',w:'plantdeck',ws:['roof','plantdeck','stairwell'],sc:'d7_roof'});
beat('d7_party',{t:'What\'s left of the afterparty: the Grand Ballroom',w:'ballroom',sc:'d7_party'});
DAYS[0]=['p_morning','p_work','p_after','p_evening','p_night'];
DAYS[1]=['d1_home','d1_station','d1_train','d1_arrival','d1_bar',null];
DAYS[2]=['d2_sirens','d2_wren','d2_badge','d2_tribute',null,'d2_booth'];
DAYS[3]=['d3_ellie','d3_memorial',()=>S.f.path_police?'d3_hart':S.f.path_marge?'d3_marge':S.f.path_wren?'d3_wren':'d3_tail','d3_noor','d3_roof',null];
DAYS[4]=[null,'d4_part2','d4_noc','d4_linda','d4_call',()=>S.f.mira_yes?'d4_under':null];
DAYS[5]=['d5_home','d5_part3','d5_frame','d5_offer',null,null];
DAYS[6]=[()=>S.f.wanted?'d6_hiding':null,'d6_finals',()=>S.f.sold?'d6_booth':S.f.inside?'d6_inside':null,'d6_wake','d6_council',()=>S.f.nyx_lift&&S.sh.owen==='owen'?'d6_lift':null];
DAYS[7]=[()=>S.f.wanted&&!S.f.cleared?'d7_arrest':'d7_positions','d7_owen',()=>(S.plan==='box'||S.plan==='seven')&&myKeys()>=4&&!S.f.box_wiped?'d7_box':'d7_stage','d7_roof','d7_party'];
