# Personal Website

A small website I'm building to track my progress and show my personal projects

**Live:** [oliverbias.com](https://oliverbias.com)


## Problems I solved:

### Links in new tabs

**Problem:** A page opened in a new tab can access the original tab through JavaScript (`window.opener`) and redirect it, for example to a fake login page.

**Solution:** I added `rel="noopener"` to every link that opens in a new tab, so the new page has no connection to the original one.

**Learned:** One small attribute can protect my visitors from phishing and keep my page from being abused for it. 

### Text contrast

**Problem:** The description below the heading was too dark, so it would be hard to read outdoors on a phone. The contrast ratio was about 3.3:1, but at least 4.5:1 is recommended.

**Solution:** I replaced `text-secondary` with `text-body-secondary`, which raises the ratio to about 7:1.

**Learned:** Even small design decisions can make a big difference in user experience. 

### XSS in Terminal 

**Problem:** The Terminal on the IT page prints whatever visitors type. When I tested it with `innerHTML`, the input `<img src=x onerror=alert(1)>` was executed.

**Solution:** I create every line with `createElement` and insert the input with `textContent`, so the browser treats it as plain text. The same test now just prints the text.

**Learned:** Never trust user input. Even in a small project of my own, one careless line can put visitors at risk without me noticing.

### Unexpected commands

**Problem:** Typing `constructor` printed internal JavaScript code, even though I never defined that command. Every JavaScript object inherits a few properties like this one.

**Solution:** I check with `Object.hasOwn` whether the command is really in my own list. Everything else gets an error message.

**Learned:** I test with input nobody would expect, and I only allow what I explicitly defined instead of trying to block everything else.
