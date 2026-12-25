/* ============ OTHER PEOPLE'S LETTERS ============
   What is in everybody's mailbox. Some of it is a way in, some of it is a reason not to go in, most of it is bills. */
SITES.letters=()=>{
const D=(d,h)=>Date.UTC(2026,5,d,h===undefined?10:h,(d*17+(h||0)*7)%60);const nm=id=>{const p=FOLK.by[id];return`${p.n} <${p.mail}>`};
/* [to, from, day in June, hour, subject, body, sent?] */
const M=[
['tom','ines',12,8,'croissants','Can we have forty on Saturday not thirty. The climbing people found us.\n\nInes'],
['tom','Kuba <kuba@postbox.qtr>',9,21,'the website','Wujek, it is all up. The login for the computer is nephew / minecraft1, do NOT put that on a sticky note.\nIf anything breaks I am in Portugal until the 30th.\n\nKuba'],
['ines','Uptown Property <rent@keystone.qtr>',18,9,'Your rent has gone up','Dear Ines Okoro,\nWe value you as a tenant and have expressed this as a number. Your new rent is £1,140.\nPrudence Vance'],
['ines','tom',13,3,'Re: croissants','Forty. Leave the back door on the latch, I come at half past four.\nTomasz'],
['dev','Kuba <kuba@postbox.qtr>',4,16,'leaving','Hi Dev, as agreed Friday is my last day. Before anyone touches the shop site: there is a copy of the whole thing in a folder called backup. Please move it off the website. I have said this three times now.\n\nKuba'],
['dev','Season Tickets <tickets@rovers.qtr>',15,12,'2026/27 season','37 years! As a thank you, here is a scarf. It is £14.'],
['pru','sav',17,18,'Harbour Row','Pru darling. The buyer pays cash and asks nothing. Do not run the check on this one, G. says it is fine.\nS.'],
['pru','Livery Yard <hello@postbox.qtr>',19,7,'Duke','He has eaten the fence again. We have added the fence to the bill.'],
['sol','ollie',19,9,'login','Sarge, I am locked out again. It wants a new one every month. Could you ask them to stop?\nOllie'],
['sol','St Brannoc Primary <office@postbox.qtr>',16,15,'Femi','Femi has told the class you once arrested a goose. Is this true? They would like you to come in and talk about it.'],
['mags','petal',20,19,'Harrow','Inspector, I have a claim number, three payments and a boat nobody has seen. I would like to know if you have the same three things.\nP. Ferreira, The Ledger',0],
['mags','petal',20,22,'Re: Harrow','I cannot discuss that.\nIf somebody were to send me documents I would have to read them.\nM. Doyle',1],
['ollie','mags',18,8,'Passwords','Oliver. A number on the end that goes up by one each month is not a new password.\nM.D.'],
['ollie','Sourdough Friends <list@postbox.qtr>',14,6,'Digest: is mine dead?','14 replies. It is dead.'],
['bea2','raf',11,10,'cabinet keys','Bea, the junction boxes still have the engineer login on them. 10.40.2.10. I raised ticket 118, then 131, then 140. Can we please do something before somebody else does?\nRaf'],
['bea2','Marina Office <berths@postbox.qtr>',17,14,'Hygge','Your bilge pump is running every nine minutes. We thought you would want to know. We can all hear it.'],
['raf','bea2',12,16,'Re: cabinet keys','Thank you Rafael. I have added it to the agenda for September.\nB. Lund'],
['raf','argus@guildhall.qtr',20,2,'Camera c07 offline','ARGUS automatic notice. Camera c07 has not answered for 41 days. This is notice 41.'],
['win','cal',20,1,'ONE MARK','dear professor ashe, i know you said no more emails about this. but it is ONE mark. question 4b. i did say "it depends"\nCallum Strand'],
['win','cal',20,9,'Re: ONE MARK','It does depend, Mr Strand. The mark was for saying on what.\nW.A.',1],
['cal','win',20,9,'Re: ONE MARK','It does depend, Mr Strand. The mark was for saying on what.\nW.A.'],
['cal','quin',15,13,'thursday','You are on at nine. Not before nine. Last time you started at eight and a man cried.\nQuin'],
['cal','Hush Support <rota@hush.qtr>',6,9,'Your first shift','Welcome to the team! You are on Tuesdays and Sundays.\n\nYou answer the tickets on the web server itself (we are between systems):\n    ssh support@hush.qtr\n    password: invisible4life\nEverybody uses the same one, so please do not change it.\n\nAnything in there that is not a ticket is not for you.'],
['cal','Hush Support <rota@hush.qtr>',18,9,'Re: Re: ticket 884','Callum, you are paid to close tickets, not to read them.\nYour shifts have been given to somebody quieter. Please forget the password.'],
['nadia','Northgate Systems <it@northgate.qtr>',10,11,'Handheld scanners','All depot scanners now share one login so nobody has to remember one. It is depot / northgate. Please do not write this in emails.'],
['nadia','hal',13,12,'the crate','Was it the lobsters? Please tell me it was the lobsters.'],
['gil','sav',2,17,'third one','All done. Same as March and April. You are a very generous insurer.\nWipe this.\nS.'],
['gil','hal',14,10,'Claim HARROW, again','Mr Thorne, this has now been paid three times, to the same account, for the same boat. I think it is a mistake? I have put the numbers in the shared folder.\nHalima, Payroll'],
['gil','hal',14,17,'Re: Claim HARROW, again','Halima. This is above your grade. Do not put it in the shared folder.\nG. Thorne',1],
['gil','petal',19,15,'A question about a boat','Mr Thorne, does the Astrea Marine company own any boats?\nPetal Ferreira, The Ledger'],
['hal','gil',14,17,'Re: Claim HARROW, again','Halima. This is above your grade. Do not put it in the shared folder.\nG. Thorne'],
['hal','IT Helpdesk <it@brindle.qtr>',16,9,'You passed!','Well done for reporting our practice phishing email. You reported it after clicking it, twice, but you did report it.\nReal ones will never ask for your password. We might, though.'],
['vic2','jo',18,16,'tills','Mr Amsel, terminal 1 has gone funny again. Can we change the shared login? It has been Tuesday something since I started.\nJo'],
['vic2','jo',18,17,'Re: tills','No shared logins exist. I have checked the policy.\nV. Amsel',1],
['jo','vic2',18,17,'Re: tills','No shared logins exist. I have checked the policy.\nV. Amsel'],
['jo','Canal Vets <care@postbox.qtr>',11,10,'Dax: weight','He is 14 kg. He is meant to be 9 kg. Please stop him working at the bank, it is the biscuits.'],
['lenny','Lucky Spin Ltd <sales@postbox.qtr>',3,14,'Your new machines','Congratulations on your twelve new Claw & Order machines. The random numbers are started from the clock, so please keep the clock right!'],
['lenny','augie',12,5,'Saturday','I will come Saturday but I will not play. I will do the crossword and watch.\nAugie'],
['mei','Appsolutely <kuba@postbox.qtr>',8,15,'Members app','The visits page takes the member number from the address bar. I know. I ran out of days. Do not tell member 1001.\n\nKuba'],
['mei','lenny',16,3,'membership','Is it too late to be a member who has never been? Asking as a member.\nLeonard'],
['augie','Maritime Museum <curator@museum.qtr>',9,17,'Alarm panel','Dear Augustin, the company who made the panel no longer exists, so the code cannot be changed. It stays 1234. Please do not let this get about.'],
['augie','Crossword Desk <puzzles@ledger.qtr>',14,8,'Your complaint','You are right. 14 down should have been "OVERCAST". We are sorry and a man has been spoken to.'],
['bri','Prop Masters <hire@postbox.qtr>',5,12,'Giant lobster, two weeks','Your inflatable lobster is ready for collection. It is nine metres long. Please bring a van.'],
['bri','dev',17,11,'our advert','The one with the kettle has been upside down since Monday. My mother likes it. Leave it.\nDev'],
['hob','sav',19,20,'the Kestrel','It will not open for the app when it rains. I pay forty-eight grand and I am standing in the rain with a phone.\nSav'],
['hob','sav',19,21,'Re: the Kestrel','Use the key.\nH.',1],
['barn','Guildhall Licensing <licensing@guildhall.qtr>',12,9,'Goose','Dear Mr Cole, a scrap licence does not cover a guard goose. Please find enclosed form G4 (Goose).'],
['barn','hob',13,13,'Marlin wing','Looking for a nearside front wing for a \'74. Will swap for work. Do not let Tyson near it.\nHob'],
['petal','mags',20,22,'Re: Harrow','I cannot discuss that.\nIf somebody were to send me documents I would have to read them.\nM. Doyle'],
['petal','Tips <tips@ledger.qtr>',21,23,'New document: 1','Somebody has left something in Inkwell. It is a drawing of a goose. It is quite good.'],
['quin','cal',14,14,'thurs','can i start at 8 this time'],
['quin','Brewery <orders@postbox.qtr>',16,8,'Delivery','Your order of 11 barrels is on the van. You have also ordered one (1) penguin, large. Is this right?'],
['sav','Kestrel Cars <hello@postbox.qtr>',1,10,'Your GT','Your phone is now your key. We suggest a PIN that is not your birthday. We see from the form that it is 8989, so: your year, twice. Fine.'],
['sav','gil',11,17,'S. LANG LTD','Same again on the 2nd. Do not use names in email.\nGilbert Thorne'],
['sav','dot',8,11,'your leaflet','Dear Mr Lang, thank you for your leaflet but I do not wish to sell. Gerald has just got used to the window.\nD. Penn'],
['dot','Your Bank <security@harbour-mutua1.qtr>',18,10,'URGENT your account','Dear customer your acount will be closed today. Reply with the long number and the three little numbers on the back.'],
['dot','dot',18,14,'Re: URGENT your account','Dear Sir, I read them to your colleague on the telephone yesterday. Do you not talk to each other?\nGerald sends his regards.\nD. Penn',1],
];
const bills={};for(const p of FOLK.all){const b=WEB.MB[p.mail]=WEB.MB[p.mail]||{box:[],who:p.id};b.who=p.id;b.box.length=0;b.n=0;const put=m=>{m.id=(b.n=(b.n||0)+1);b.box.push(m)};
 const sharp=['mags','vic2','win'].includes(p.id),L=[];
 L.push({from:'Harbour Mutual <statements@harbourmutual.qtr>',subj:'Your June statement',t:D(1+p.i%6,6),read:1,body:`Dear ${p.n},\nYour statement for account ${p.acc} is ready. Sign in at harbourmutual.qtr to read it.\nWe will never ask for your password in an email. This is an email.`});
 if(!sharp)L.push({from:'Perch <hello@perch.qtr>',subj:`${p.first}, you have been missed`,t:D(3+p.i%9,18),read:1,body:`${2+p.i%5} people you may know have posted things you may like.\nYour name is ${p.h}. If you have forgotten your password you are probably using the usual one.`});
 if(p.i%3===0)L.push({from:'Volt <receipts@volt.qtr>',subj:'Your receipt',t:D(6+p.i%8,13),read:1,body:['1 × extension lead, 4 way   £9.00','1 × kettle   £24.00','1 × camera, doorbell   £39.00\nThe first password is on the sticker. Change it. Nobody changes it.','2 × smart bulb   £22.00'][p.i%4]+'\n\nKeep this email. It is your guarantee.'});
 if(p.i%4===1)L.push({from:'Northgate <tracking@northgate.qtr>',subj:'We called and you were in',t:D(9+p.i%7,16),read:1,body:'We left your parcel with a neighbour who also says they were in.'});
 for(const[to,fr,d,h,su,bo,out]of M)if(to===p.id){const f=fr.includes('@')?fr:nm(fr);if(out)L.push({from:nm(p.id),to:to==='dot'?'security@harbour-mutua1.qtr':f,subj:su,body:bo,t:D(d,h),read:1,out:1});else L.push({from:f,to:p.mail,subj:su,body:bo,t:D(d,h),read:d<19?1:0,...(/mutua1/.test(f)?{ip:'203.0.113.77',spf:'none'}:{})})}
 L.sort((a,b)=>a.t-b.t).forEach(put)}
/* the post offices themselves */
const doms=new Set(FOLK.all.map(p=>p.mail.split('@')[1]).concat('postbox.qtr','ledger.qtr','guildhall.qtr'));for(const d of doms){const ip=NET.pubip('mx'+d);if(!NET.dns(d,'MX').length)NET.dset(d,'MX','mail.'+d);PMAIL.open(d,ip)}};
