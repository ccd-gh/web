const RADIOS = document.querySelectorAll('input[name=pv-mode]');
const MAIN = document.querySelector('#pv-main');

let mode = "help";

RADIOS[0].checked = "checked";

// Check help by default
function update_mode(x) {
    const SELF = x.srcElement
    mode = SELF.value;
    if (mode == "help") {
	document.querySelectorAll("#pv-main span").forEach(function(y) {
	    y.style.cursor = "help";
	})
    } else {
	document.querySelectorAll("#pv-main span").forEach(function(y) {
	    y.style.cursor = "pointer";
	})
    }
}

RADIOS.forEach(function(i) {
    i.addEventListener('change', update_mode)
});

function display_help_text(category) {
    const AREA = document.getElementById("pv-help");
    if (category == 1) {
	AREA.innerHTML = `
<h2>Health</h2>
<h3>Definition</h3>
<p>
Health and medical data, which includes data from any user provided health or medical data. This also contains fitness and exercise data, including the Motion and Fitness API. It includes things like your device’s accelerometers, gyroscopes, pedometer, magnetometer, and barometer. This can be collected for fitness tracking, health-related matters, and more.<br>
Do note that sensor data not used for health related purposes get its own category.
</p>

<h3>Potential benefits:</h3>

Having a music playlist go along with a workout. Having a third-party health tracking app track steps (like Garmin, Pokemon Go). This data normally requires permission to be collected, but please ensure it is optional within the privacy policy.

<h3>Potential consequences:</h3>

While not normally sold, data that is collected could be used against you in insurance-related schemes, as we have seen before.

<h3>Search Terms:</h3>

active minutes, activity tracking, Apple HealthKit, barometer, calories, fitness, food, Google Fit, gyroscopes, health, heart rate, motion, sleep, steps, walk, water, weight 
<br>Sensitivity Value: <span class="dred">Very High</span>

`
    }
    if (category == 2) {
	AREA.innerHTML = `
<h2>Sensor</h2>
<h3>Definition</h3>
<p>
Sensor data that is not used for health purposes. This includes, but is not limited to, your device’s accelerometers, gyroscopes, pedometer, magnetometer, barometer, lidar sensor, and more. How could you use this data for non-health data? For example, the gyroscope is used to track steps, but also the orientation of your phone.<br>
Note that if the data is used for health related issues, it is put in the health category.
</p>

<h3>Potential benefits:</h3>

Barometer for checking air pressure. Accelerometer for checking velocity. Magnetometer used to check magnetic fields. You get the idea.

<h3>Potential consequences:</h3>

Apps could log accelerometer data and find out daily habits and possibly get more info if combined with other data.

<h3>Search Terms:</h3>

active minutes, activity tracking, barometer, gyroscopes, motion, water, lidar, sensor
<br>Sensitivity Value: <span class="orange">High</span>
`
    }
    if (category == 3) {
	AREA.innerHTML = `
<h2>Purchases</h2>
<h3Definition:</h3>
<p>
An account’s or individual’s purchases or purchase tendencies. This data is commonly used to identify patterns and trends in your spending behavior, which is normally used for advertising purposes, whether from the service you are shopping with, or with third parties.
</p>
<h3>Potential benefits:</h3>

Buying an item or series of items consistently can lead to you getting coupons for similar items. Another way of putting it is advertising accuracy.

<h3>Potential consequences:</h3>

You may get hyper-specific ads that seem to “read your mind,” but are ultimately based on complex algorithms that track patterns in your spending behavior. The consequence is also its benefit, advertising accuracy.

<h3>Search Terms:</h3>

purchases, shopping, spending
<br>Sensitivity Value: <span class="orange">High</span>
`
    }
    if (category == 4) {
	AREA.innerHTML = `
<h2>Financial</h2>
<h3>Definition:</h3>

<p>
Payment information, such as form of payment, payment card number, or bank account number. <span class="highlight">If an app uses a payment service (like Stripe, Shopify, or Paypal), and is not collected, it does not need to be disclosed in a privacy policy. You should read the privacy policy of whatever payment service a given app or website is using</span> to understand how they collect and protect your data as well. This category can also contain your credit score, salary, income, assets, debts, or any other financial information.
</p>

<h3>Potential benefits:</h3>

Online shopping service remembering your card information, or a subscription service that is billed every month. When a company is collecting credit information, they can use this to help track your credit score and give you recommendations based on that.

<h3>Potential consequences:</h3>

Stolen credit card information, phishing attacks, or identity theft. This is one of the most sought-after types of data in a data breach, and is certainly the most lucrative when it is stolen. This type of data collection can lead to a lot of stress that is out of your control once it is breached.

<h3>Search Terms:</h3>

assets, bank account, card number, credit score, debts, income, payment, payment service, salary
<br>Sensitivity Value: <span class="dred">Very High</span> 
`
    }
    if (category == 5) {
	AREA.innerHTML = `
<h2>Coarse location</h2>
<h3>Definition:</h3>

Coarse location is the location of you or your device with up to an accuracy of a latitude and longitude with two decimal places, such as Approximate Location Services. 
<br>
1st decimal: ~ 11.1km (6.9 mi); A city<br>
2nd decimal: ~ 1.1km (0.5 mi); A neighborhood or village

<h3>Potential benefits:</h3>

Using GPS while travelling, playing location-based games like Pokemon Go.

<h3>Potential consequences:</h3>

They get access to your location and possibly your neighborhood, the
general area of your workplace, etc.

<h3>Search Terms:</h3>

approximate, bluetooth, coarse, GPS, IP address, location, ultra wideband
<br>Sensitivity Value: <span class="orange">High</span> 
`
    }
    if (category == 6) {
	AREA.innerHTML = `
<h2>Precise location</h2>
<h3>Definition:</h3>

Precise location is information that describes the location of you or your device with the same or greater resolution as latitude and longitude with three or more decimal places. 
<br>
3rd decimal: ~ 110m (360 ft); A building<br>
4th decimal: ~ 11m (36 ft): A tennis court<br>
5th decimal: ~ 110cm (3 ft); A guitar<br>
6th decimal: ~ 11cm (4 in): A deck of cards<br>
7th decimal: ~ 11mm (0.5 in): The thickness of one AAA battery. This is how accurate iPhones are when tracking devices like AirTags.

<h3>Potential benefits:</h3>

Finding your lost AirPods, using GPS while travelling, playing location-based games like Pokemon Go.

<h3>Potential consequences:</h3>

You can be tracked down to the inch due to the volume of Apple devices in most populated areas of the USA. While precise data isn't commonly stored for long periods of time, it can be, and can be shared with data brokers, law enforcement, and potential bad actors.

<h3>Search Terms:</h3>

bluetooth, GPS, IP address, location, precise, ultra wideband
<br>Sensitivity Value: <span class="dred">Very High</span>
`
    }
    if (category == 7) {
	AREA.innerHTML = `
<h2>Contact Info</h2>
<h3>Definition:</h3>

Information such as first or last name, email address, phone number, home address, physical address, mailing address, or any other information that can be used to contact you outside an app or website. This information is considered directly identifiable.

<h3>Potential benefits:</h3>

Getting items shipped to you that you ordered using online shopping, a delivery driver contacting you in regards to a food delivery, a newsletter sent via email.

<h3>Potential consequences:</h3>

This is the number one source that scammers use to send you spam calls, texts, and emails, if the company experiences a data breach.

<h3>Search Terms:</h3>

name, address, email, phone number, text
<br>Sensitivity Value: <span class="green">Low</span>
`
    }
    if (category == 8) {
	AREA.innerHTML = `
<h2>Contacts</h2>
<h3>Definition:</h3>

A list of contacts in your phone, address book, or social graph. This would be directly identifiable information for your contacts, or to put it in another way, the "Contact Info" category for all your contacts.

<h3>Potential benefits:</h3>

Finding friends who use the same service.

<h3>Potential consequences:</h3>

You are giving out direct identifying information about your friends and family without their consent. This option has the same consequences as contact info for yourself, but it's for all your contacts instead. This allows scammers to send your friends and family spam calls, texts, and emails if the company experiences a data breach.

<h3>Search Terms:</h3>

address book, contacts, friends list
<br>Sensitivity Value: <span class="yellow">Moderate</span>
`
    }
    if (category == 9) {
	AREA.innerHTML = `
<h2>Text</h2>
<h3>Definition:</h3>

Any text created by you or used by you, such as text messages, emails or AI chatbot prompts. If these are used for customer support data, see the "Customer Support" category.

<h3>Potential benefits:</h3>

Direct messages with people in a chat app

<h3>Potential consequences:</h3>

If this data is stored in a chatting service not using end-to-end encryption and the data is leaked, a lot of
personal info might be leaked too, depending on chat contents.

<h3>Search Terms:</h3>

chat, direct message, email, text, user content
<br>Sensitivity Value: <span class="yellow">Moderate</span>
`
    }
    if (category == 10) {
	AREA.innerHTML = `
<h2>Images</h2>
<h3>Definition:</h3>

Photos, screenshots, etc. created or used by you. If the images are used for customer support data, see the "Customer Support" category.

<h3>Potential benefits:</h3>

Photos being uploaded to a photo sharing platform

<h3>Potential consequences:</h3>

User content can be used to train AI, which in turn can be used in scams that use AI to mimic your likeness to trick families into sending a scammer money.

<h3>Search Terms:</h3>

capture, photos, images, user content
<br>Sensitivity Value: <span class="orange">High</span>
`
    }
    if (category == 11) {
	AREA.innerHTML = `
<h2>Recordings</h2>
<h3>Definition:</h3>

Videos or recordings of gameplay, etc. created or used by you. If this is used is used for customer support data, see the "Customer Support" category.


<h3>Potential benefits:</h3>

Videos being uploaded into a video sharing platform.

<h3>Potential consequences:</h3>

User content can be used to train AI, which in turn can be used in scams that use AI to mimic your likeness to trick families into sending a scammer money. This is especially true for videos.

<h3>Search Terms:</h3>

capture, gameplay, recordings, user content, videos
<br>Sensitivity Value: <span class="orange">High</span>
`
    }
    if (category == 12) {
	AREA.innerHTML = `
<h2>Audio</h2>
<h3>Definition:</h3>

Audio recordings used or made by you. If this is used is used for customer support data, see the "Customer Support" category.

<h3>Potential benefits:</h3>

Audio recordings being used for making music

<h3>Potential consequences:</h3>

User content can be used to train AI, which in turn can be used in scams that use AI to mimic your likeness to trick families into sending a scammer money.

<h3>Search Terms:</h3>

audio, recordings, user content, voice
<br>Sensitivity Value: <span class="orange">High</span>
`	
    }
    if (category == 13) {
	AREA.innerHTML = `
<h2>Customer Support</h2>
<h3>Definition:</h3>

Anything you make during a customer support ticket, for example, screenshots of a bug.

<h3>Potential benefits:</h3>

Working with customer support to resolve an issue. (Oh really?)

<h3>Potential consequences:</h3>

Some information may be leaked beyond the support ticket that you did not intend to, though this is unlikely.

<h3>Search Terms:</h3>

audio, capture, customer support, email, recordings, text, user content, videos, voice
<br>Sensitivity Value: <span class="dgreen">Very Low</span>
`
    }
    if (category == 14) {
	AREA.innerHTML = `
<h2>Search</h2>
<h3>Definition:</h3>

Information about searches performed in the app or website.

<h3>Potential benefits:</h3>

Remembering what you searched for previously, updating a social feed based on search history. A shopping app using this data alongside purchase data to show you things that you’re more likely to buy based on your searches.

<h3>Potential consequences:</h3>

Advertising accuracy is both a pro and con to search data.

<h3>Search Terms:</h3>

search, history
<br>Sensitivity Value: <span class="orange">High</span>
`
    }
    if (category == 15) {
	AREA.innerHTML = `
<h2>Browsing</h2>
<h3>Definition:</h3>

Information about content the user has viewed that is not part of the app, such as websites. This is mostly attributed to cookies, and other similar third-party tracking tools.

<h3>Potential benefits:</h3>

Remembering who you are based on the third-party tracking tools.

<h3>Potential consequences:</h3>

Access to track the sites and apps you use outside of the app or website you are on, which has been a notable privacy concern since 1996 since the cookie tool was more publicly known.

<h3>Search Terms:</h3>

cookies, browsing history, third party tracking, trackers
<br>Sensitivity Value: <span class="dred">Very High</span>
`
    }
    if (category == 16) {
	AREA.innerHTML = `
<h2>Identifiers</h2>
<h3>Definition:</h3>

This is data like your screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that can be used to identify a particular user or account. It can also be your device’s advertising identifier, or other device-level ID. This type of data is very common, and weirdly enough, might not be considered directly identifiable on its own, despite its name.

<h3>Potential benefits:</h3>

Customized username on a social media platform. Better security for apps that are utilizing device-based authentication.

<h3>Potential consequences:</h3>

If a username can be linked to you via other identifying information, like your name, that could have wider privacy consequences if you reuse that username across all services.

<h3>Search Terms:</h3>

account ID, advertising ID, customer number, device ID, handle, IMEI, MAC address, screen name, serial number, user name, UUID
<br>Sensitivity Value: <span class="green">Low</span> 
`
    }
    if (category == 17) {
	AREA.innerHTML = `
<h2>Usage</h2>
<h3>Definition:</h3>

Ways you interact with the app or website, like app launches, taps, clicks, scrolling information, music listening data, video views, saved place in a game, video, or song, or other information about how you interact with the app or website. This also contains advertising data, such as information about the advertisements you have seen or clicked. This data can be used to make suggestions based on your behaviors within the app.

<h3>Potential benefits:</h3>

A video platform that uses an algorithm to make your feed feel more personalized based on how you use the platform, improve UI/UX based on how they interact with the website or app.

<h3>Potential consequences:</h3>

Making the app very addictive, since they understand how and when you interact with content within that app. This is what we’ve seen with Facebook and “ragebait” content for years now. Additionally, advertising accuracy is both a pro and con.

<h3>Search Terms:</h3>

advertising, analytics, clicked, engagement, interact, likes, usage data, user interaction, viewed, views
<br>Sensitivity Value: <span class="yellow">Moderate</span>
`
    }
    if (category == 18) {
	AREA.innerHTML = `
<h2>Sensitive info</h3>
<h3>Definition:</h3>

Racial or ethnic data, sexual orientation, pregnancy or childbirth information, disability, religious or philosophical beliefs, trade union membership, political opinion, genetic information, or biometric data.

<h3>Potential benefits:</h3>

An online insurance service having access to your medical records, a telemed doctor's office.

<h3>Potential consequences:</h3>

We have seen many data breaches after this kind of data, including the 23&Me data breach in 2023, which contained genetic information, among others.

<h3>Search Terms:</h3>

belief, biometric, childbirth, disability, ethnic, genetic, philosophical, political, pregnancy, racial, religious, sensitive information, sexual orientation, union
<br>Sensitivity Value: <span class="dred">Very High</span>
`
    }
    if (category == 19) {
	AREA.innerHTML = `
<h2>Diagnostics</h2>
<h3>Definition:</h3>

Data collected for the purposes of measuring technical diagnostics related to the app. Often used to track crash logs, launch time, hang rate, or energy use.

<h3>Potential benefits:</h3>

If an app is acting up, this data is used by the developers to resolve those issues.

<h3>Potential consequences:</h3>

This can contain a lot of detailed usage data, but is not commonly stored.

<h3>Search Terms:</h3>

crash logs, diagnostics, energy use, launch time
<br>Sensitivity Value: <span class="dgreen">Very Low</span>
`
    }
    if (category == 20) {
	AREA.innerHTML = `
<h2>Other data</h2>
<h3>Definition:</h3>

Any other data types not mentioned.

<h3>Potential benefits:</h3>

Use your best judgment!

<h3>Potential consequences:</h3>

Use your best judgment!

<h3>Search Terms:</h3>

Other data
<br>Sensitivity Value: Use your best judgement!
`
    }
}

function handle_click(category) {
    if (mode == "help") {
	const HELP = document.querySelector("#pv-help");
	display_help_text(category);
	HELP.innerHTML = `<br>
<a href="javascript:void(0)" onclick="document.querySelector('#pv-help').innerHTML = ''">
<i class="fas fa-close"></i>Close ${HELP.children[0].innerText} Explanation</a>
` + HELP.innerHTML;
	return;
    }
    const SEL = MAIN.children[category - 1];
    if (mode == "hl") {
	let color = SEL.style.background;
	// Very competent language, do not look in css file.
	if (color == "") {
	    SEL.style.background = "#00AAAA"
	}
	if (color == "rgb(0, 170, 170)") {
	    SEL.style.background = "#DDDD00"
	}
	if (color == "rgb(221, 221, 0)") {
	    SEL.style.background = "darkred"
	}
	if (color == "darkred") {
	    SEL.style.background = ""
	}
	return;
    }
    if (mode == "box") {
	const TEXT = SEL.children[1];
	let border = TEXT.style.border;
	if (border == "") {
	    TEXT.style.border = "dotted"
	}
	if (border == "dotted") {
	    TEXT.style.border = "double"
	}
	if (border == "double") {
	    TEXT.style.border = "solid"
	}
	if (border == "solid") {
	    TEXT.style.border = ""
	}
	return;
    }
    if (mode == "clear") {
	SEL.style.background = "";
	SEL.children[1].style.border = "";
    }
}
