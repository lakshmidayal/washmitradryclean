WashMitra Laundry & Dry Care - Ordering Website (version 1)
A simple static website. Customers choose services, see an estimated price, fill in pickup details, and send the order request through WhatsApp. No backend, no database, no paid service.
Folder structure
```
WashMitra/
├── index.html    page structure (sections, form, modal)
├── style.css     colours and layout
├── script.js     cart, price maths, form checks, WhatsApp link
├── config.js     ALL business settings  <-- you edit this file
└── README.md     this guide
```
1. Run it on your computer
Easiest: double-click `index.html`. It opens in your browser.
You need internet the first time, because Bootstrap, Bootstrap Icons and the Poppins font load from a CDN.
Optional (a local server, closer to real hosting):
```
cd WashMitra
python -m http.server 8000
```
Then open http://localhost:8000
2. Change your details (only edit `config.js`)
What	Where in `config.js`
Brand name	`brandName`
WhatsApp number for orders	`whatsappNumber` - digits only, with country code, no `+` or spaces. Example format: `91 9810893219` then your 10-digit number
Phone number shown on site	`contactNumber`
Shop address, opening hours	`shopAddress`, `openingHours`
Social links	`social` (leave `""` to hide)
Service area and delivery fees	`pinCodes` (one line per PIN code: `area` and `fee` in rupees)
Minimum order	`minimumOrder` (set `0` to turn off)
Prices	`services` -> `options` -> `price`
Price units	each option has `unit`: `"kg"`, `"item"`, `"set"` or `"panel"`
"Starting at" price	`startingAt: true` on that option
Time slots	`timeSlots`
Coupons	`coupons` (empty by default)
Policies	`policies` (these are DRAFTS)
When your real prices are ready, set `showSamplePriceNotice: false`.
To add a new service, copy one block inside `services`, give it a new unique `id`, and change the name, icon, description and price.
Icons come from https://icons.getbootstrap.com (use the class name, for example `bi-bag`).
The page title (browser tab) also updates from `brandName`. For the search-engine description, edit the `<meta name="description">` line in `index.html`.
3. What was tested
Tested in a headless Chrome browser (desktop 1280px and phone 375px):
Cart: add, + / - buttons, typing a quantity, remove, kg uses 0.5 steps, items use whole numbers.
Prices: subtotal, minimum-order top-up, PIN-based delivery fee, coupon (percent with cap), estimated total.
Form: empty form, wrong mobile, past date, PIN not in service area (shows WhatsApp help link), "different delivery address" needs a note, tick-box required.
Review window shows details before sending.
WhatsApp link: correct `https://wa.me/<number>?text=...` format, URL-encoded (`&`, `#`, line breaks are safe). Same order keeps the same reference; a changed order gets a new one.
No data saved in the browser. No horizontal scrolling on a 375px phone. The sticky "Book a Pickup" button hides when you reach the form.
Please also test on your own phone and with your real WhatsApp number before launch.
Note: WhatsApp itself was not opened in the tests. The link format and message text were checked.
4. Features that need a backend or outside service
This version cannot do these. Add them only when the business needs them:
Saving orders (database, order list, order history)
Knowing that a customer actually pressed Send in WhatsApp
Customer accounts and login
Online payment (UPI / cards / payment gateway)
Live order tracking, SMS or email alerts
Checking live delivery availability or time slots that fill up
Coupons that cannot be edited by customers (coupons in `config.js` are visible to anyone who views the page source)
Automatic invoices and GST bills
5. Put it online (free options)
All of these host static files. Upload the four files (`index.html`, `style.css`, `script.js`, `config.js`).
Netlify (easiest)
Go to https://app.netlify.com/drop
Drag the `WashMitra` folder onto the page.
You get a link like `yourname.netlify.app`. Add your own domain later in Site settings -> Domains.
GitHub Pages
Create a GitHub repository and upload the files.
Settings -> Pages -> Source: "Deploy from a branch" -> `main` / root -> Save.
Your site appears at `https://<username>.github.io/<repo>/`.
Cloudflare Pages
Workers & Pages -> Create -> Pages -> Upload assets.
Upload the folder and deploy.
Normal web hosting (cPanel)
Open File Manager -> `public_html`.
Upload the four files there. Visit your domain.
After any change in `config.js`, upload that file again.
6. Before you launch - checklist
[ ] Real WhatsApp number in `whatsappNumber`
[ ] Real phone, address, hours, service-area PIN codes and fees
[ ] Real prices; `showSamplePriceNotice` set to `false`
[ ] Every policy read, edited and approved by the owner (cancellation, lost/damaged, refund, privacy, terms)
[ ] Your own logo / photos if you want them (the hero is an illustration; logo is a simple icon)
[ ] Send yourself a test order from a phone
[ ] Social links added