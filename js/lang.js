/* SAMALI – English / हिन्दी switcher (works on the home page and all service pages).
   Add <script src="js/lang.js"></script> just before </body>.  Choice is remembered across pages. */
(function(){
 var HI={
 'Skip to main content':'मुख्य सामग्री पर जाएँ',
 'High contrast':'उच्च कंट्रास्ट',
 'Ministry of Statistics & Programme Implementation':'सांख्यिकी और कार्यक्रम कार्यान्वयन मंत्रालय',
 'Register':'पंजीकरण','Login':'लॉगिन','Home':'होम','Open ↗':'खोलें ↗',
 'View Details':'विवरण देखें','View More Details':'अधिक विवरण देखें','View More Details ↗':'अधिक विवरण देखें ↗',
 'Stationery Inventory Interface for Record and Allocation':'रिकॉर्ड और आवंटन हेतु स्टेशनरी इन्वेंटरी इंटरफ़ेस',
 'Aadhaar Enabled Biometric Attendance System':'आधार सक्षम बायोमेट्रिक उपस्थिति प्रणाली',
 'Meeting Information Location And Arrangement':'बैठक सूचना, स्थान और व्यवस्था',
 'Management Interface for Information on Digital Application Assets and System':'डिजिटल एप्लिकेशन परिसंपत्तियों और प्रणाली की सूचना हेतु प्रबंधन इंटरफ़ेस',
 'Monitor inventory, requests and approvals':'इन्वेंटरी, अनुरोधों और अनुमोदनों की निगरानी करें',
 'Real-time attendance dashboards':'रियल-टाइम उपस्थिति डैशबोर्ड',
 'Check availability, book instantly':'उपलब्धता जाँचें, तुरंत बुक करें',
 'All digital applications, one access point':'सभी डिजिटल एप्लिकेशन, एक ही प्रवेश बिंदु',
 'Track stationery stock, process item requests and approve allocations in one place.':'स्टेशनरी स्टॉक ट्रैक करें, वस्तु अनुरोध संसाधित करें और आवंटन एक ही स्थान पर स्वीकृत करें।',
 'Attendance synced directly from the biometric system, visible as it happens.':'उपस्थिति सीधे बायोमेट्रिक प्रणाली से सिंक होती है और तुरंत दिखाई देती है।',
 'Manage official meeting room bookings without calls or emails.':'कॉल या ईमेल के बिना आधिकारिक बैठक कक्ष की बुकिंग प्रबंधित करें।',
 'Centralized access and management of applications, assets and systems.':'एप्लिकेशन, परिसंपत्तियों और प्रणालियों का केंद्रीकृत एक्सेस और प्रबंधन।',
 'Stationery Inventory & Allocation':'स्टेशनरी इन्वेंटरी और आवंटन',
 'Online Meeting Room Booking':'ऑनलाइन बैठक कक्ष बुकिंग',
 'Digital Applications & Systems':'डिजिटल एप्लिकेशन और प्रणालियाँ',
 'Live attendance, straight from the device':'लाइव उपस्थिति, सीधे डिवाइस से',
 'Find a free room and book it':'खाली कमरा खोजें और बुक करें',
 'Find a free room and book it online':'खाली कमरा खोजें और ऑनलाइन बुक करें',
 'Every digital system in one place':'हर डिजिटल प्रणाली एक ही स्थान पर',
 'Monitor inventory, stationery requests, approvals and item allocation.':'इन्वेंटरी, स्टेशनरी अनुरोध, अनुमोदन और वस्तु आवंटन की निगरानी करें।',
 'Real-time attendance dashboards synced directly from the biometric system.':'बायोमेट्रिक प्रणाली से सीधे सिंक होने वाले रियल-टाइम उपस्थिति डैशबोर्ड।',
 'Check room availability and manage official meeting room bookings efficiently.':'कमरे की उपलब्धता जाँचें और आधिकारिक बैठक कक्ष बुकिंग कुशलता से प्रबंधित करें।',
 'Centralized access and management of digital applications, assets and systems.':'डिजिटल एप्लिकेशन, परिसंपत्तियों और प्रणालियों का केंद्रीकृत एक्सेस और प्रबंधन।',
 'STIRA replaces paper registers and file movement with a single online system. Officials raise stationery requests from their dashboard, approvers act on them, and every item issued or returned is recorded.':'STIRA कागज़ी रजिस्टरों और फ़ाइलों की आवाजाही की जगह एक ही ऑनलाइन प्रणाली देता है। अधिकारी अपने डैशबोर्ड से स्टेशनरी अनुरोध करते हैं, अनुमोदक उन पर कार्रवाई करते हैं, और जारी या वापस की गई हर वस्तु दर्ज होती है।',
 'Raise stationery and item requests online':'स्टेशनरी और वस्तु अनुरोध ऑनलाइन करें',
 'Approvers review and approve requests in one place':'अनुमोदक एक ही स्थान पर अनुरोधों की समीक्षा और स्वीकृति करते हैं',
 'Track every request from submission to disbursal':'हर अनुरोध को जमा करने से लेकर वितरण तक ट्रैक करें',
 'Return requests and urgent (Tatkal) requests supported':'वापसी अनुरोध और तत्काल (Tatkal) अनुरोध उपलब्ध',
 'AEBAS brings attendance from the biometric system into SAMALI. Employees can check their own attendance, and authorised officials get dashboards that update as attendance is recorded.':'AEBAS बायोमेट्रिक प्रणाली की उपस्थिति को SAMALI में लाता है। कर्मचारी अपनी उपस्थिति देख सकते हैं, और अधिकृत अधिकारियों को ऐसे डैशबोर्ड मिलते हैं जो उपस्थिति दर्ज होते ही अपडेट हो जाते हैं।',
 'Attendance synced directly from biometric devices':'उपस्थिति सीधे बायोमेट्रिक उपकरणों से सिंक होती है',
 'Dashboards that update in real time':'रियल-टाइम में अपडेट होने वाले डैशबोर्ड',
 'Day-wise and month-wise attendance views':'दिनवार और माहवार उपस्थिति दृश्य',
 'Regularisation requests for missed or incorrect punches':'छूटी या गलत पंच के लिए नियमितीकरण अनुरोध',
 'MILAN lets you check which meeting rooms are free and book one for your meeting from your dashboard, so there is no need for phone calls, emails or paper requests.':'MILAN से आप देख सकते हैं कि कौन-से बैठक कक्ष खाली हैं और अपने डैशबोर्ड से अपनी बैठक के लिए एक बुक कर सकते हैं, इसलिए फ़ोन कॉल, ईमेल या कागज़ी अनुरोध की ज़रूरत नहीं पड़ती।',
 'See room availability before you book':'बुक करने से पहले कमरे की उपलब्धता देखें',
 'Book a room for official meetings online':'आधिकारिक बैठकों के लिए कमरा ऑनलाइन बुक करें',
 'Know the status of every booking':'हर बुकिंग की स्थिति जानें',
 'Keep track of upcoming and past bookings':'आगामी और पिछली बुकिंग पर नज़र रखें',
 'MIDAS keeps information about the Ministry’s digital applications, assets and systems in one managed place, so the right people can find what they need and request access in an organised way.':'MIDAS मंत्रालय के डिजिटल एप्लिकेशन, परिसंपत्तियों और प्रणालियों की जानकारी एक प्रबंधित स्थान पर रखता है, ताकि सही लोग ज़रूरी जानकारी पा सकें और व्यवस्थित तरीके से एक्सेस का अनुरोध कर सकें।',
 'One place for applications, assets and systems':'एप्लिकेशन, परिसंपत्तियों और प्रणालियों के लिए एक ही स्थान',
 'Controlled access for the right users':'सही उपयोगकर्ताओं के लिए नियंत्रित एक्सेस',
 'Access requests with visible status':'स्थिति दिखाने वाले एक्सेस अनुरोध',
 'Supporting files such as PDF, PNG and MP4 kept with the record':'PDF, PNG और MP4 जैसी सहायक फ़ाइलें रिकॉर्ड के साथ रखी जाती हैं',
 'Open STIRA ↗':'STIRA खोलें ↗','Open AEBAS ↗':'AEBAS खोलें ↗','Open MILAN ↗':'MILAN खोलें ↗','Open MIDAS ↗':'MIDAS खोलें ↗',
 'SAMALI | All Rights Reserved, Designed and Developed by':'SAMALI | सर्वाधिकार सुरक्षित, डिज़ाइन एवं विकास:',
 'PRIVACY POLICY':'गोपनीयता नीति','DISCLAIMER':'अस्वीकरण'
 };
 var KEY='samali-lang',d=document,root=d.documentElement,items=[];

 // Devanagari font + spacing fix for Hindi
 var f=d.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap';d.head.appendChild(f);
 var st=d.createElement('style');
 st.textContent='html[lang="hi"] body{font-family:"Plus Jakarta Sans","Noto Sans Devanagari",system-ui,sans-serif}html[lang="hi"] .kicker,html[lang="hi"] h1,html[lang="hi"] .h1{letter-spacing:0!important}';
 d.head.appendChild(st);

 function norm(s){return s.replace(/\s+/g,' ').trim()}
 var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentNode&&n.parentNode.nodeName;
  if(p==='SCRIPT'||p==='STYLE'||p==='NOSCRIPT')return NodeFilter.FILTER_REJECT;
  return norm(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 var n;while((n=w.nextNode())){
  var k=norm(n.nodeValue);
  if(HI.hasOwnProperty(k)){
   var m=n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);
   items.push({n:n,en:n.nodeValue,hi:m[1]+HI[k]+m[2]});
  }
 }
 var btns=[].slice.call(d.querySelectorAll('.lang button'));
 function set(l){
  items.forEach(function(it){it.n.nodeValue=l==='hi'?it.hi:it.en});
  root.lang=l;
  btns.forEach(function(b){var on=b.getAttribute('lang')===l;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  try{localStorage.setItem(KEY,l)}catch(e){}
 }
 btns.forEach(function(b){b.type='button';b.onclick=function(){set(b.getAttribute('lang'))}});
 var saved='en';try{saved=localStorage.getItem(KEY)||'en'}catch(e){}
 if(saved==='hi')set('hi');
})();
