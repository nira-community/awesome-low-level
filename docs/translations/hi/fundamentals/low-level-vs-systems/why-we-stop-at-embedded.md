#### यह गाइड Embedded Systems तक ही क्यों सीमित है?

Low-Level Programming का इस्तेमाल कई तरह के software में हो सकता है। चाहे वह video codec हो, database, game या web server, performance बेहतर करने या memory का उपयोग कम करने के लिए Low-Level Programming की ज़रूरत पड़ सकती है। लेकिन इस गाइड का मुख्य फोकस Systems Programming के साथ Low-Level Programming के संबंध पर है। यानी ऐसे software और infrastructure को बनाने पर, जिनका इस्तेमाल दूसरे programs करते हैं और जिनके आधार पर वे काम करते हैं।

**[Embedded Systems](https://en.wikipedia.org/wiki/Embedded_system)** इस गाइड में hardware के सबसे करीब आने वाला विषय है। [Firmware](https://en.wikipedia.org/wiki/Firmware) वह software है जो किसी device को control करता है। यह दूसरे software को किसी device के hardware का इस्तेमाल करने के लिए ज़रूरी सुविधाएँ देकर मदद करता है।

मान लीजिए कि किसी sensor को तय समय के अंदर पर कुछ data जमा करना है। इसके लिए firmware hardware registers को configure कर सकता है, interrupts के ज़रिए घटनाओं का पता लगा सकता है और timers का इस्तेमाल कर सकता है। अगर कुछ कामों को तय समय-सीमा के भीतर पूरा करना ज़रूरी हो, तो [Real-Time Operating System (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) का इस्तेमाल किया जा सकता है। यह Low-Level Programming और Systems Programming, दोनों का अच्छा उदाहरण है।

इसके बाद आता है **Hardware Design**। किसी मौजूदा processor के लिए program लिखना और खुद processor design करना दो अलग-अलग काम हैं। Digital Logic डिजाइन मे [Hardware Description language](https://en.wikipedia.org/wiki/Hardware_description_language) जैसे Verilog और VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array), chip design और CPU microarchitecture इस क्षेत्र के विषय हैं। यह गाइड इन्हें विस्तार से cover नहीं करेगी।

इसके कुछ कारण हैं:

- **यह एक अलग क्षेत्र है।** Hardware Design, Electrical और Computer Engineering का हिस्सा है। यहाँ हमारा काम मौजूदा CPU के लिए instructions लिखना नहीं, बल्कि यह design करना होता है कि circuits कैसे व्यवस्थित होंगे और कैसे काम करेंगे। इसके लिए simulators, synthesis tools और waveform viewers जैसे tools की ज़रूरत होती है, जिनसे circuits और signals के व्यवहार को समझा जा सकता है।

- **यह अपने आप में बहुत बड़ा विषय है।** ऊपर बताए गए हर विषय के लिए अलग learning roadmap की ज़रूरत पड़ सकती है। इन्हें केवल एक छोटे introduction में ठीक से समझाना संभव नहीं है।

- **Low-Level Programming सीखने के लिए खुद hardware design करना ज़रूरी नहीं है।** आपको बस यह समझना होगा कि processor instructions को कैसे execute करता है और memory कैसे काम करती है। इतनी समझ software लिखने के लिए काफी होती है। इसलिए इस गाइड के Electronics section में केवल ज़रूरी बातें शामिल की गई हैं।

> यदि आप hardware design में रुचि रखते हैं, तो आप बेसिक [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) फंडामेंटल्स अनुभागों से शुरुआत कर सकते हैं। आप सीधे हार्डवेयर के साथ काम करके जान सकते हैं कि embedded development अन्य क्षेत्रों से कैसे संबंधित है।