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
