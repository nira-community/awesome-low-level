## 1. Basic Electronics

Hardware-க்கு நெருக்கமா software எழுதப் போறதால hardware எப்படி வேலை செய்யுதுன்னு கொஞ்சம் தெரிஞ்சிருக்கிறது நல்லது. Electrical engineering முழுசோ, சொந்த processor design பண்ணுறதோ இப்ப தேவையில்லை. Electronic components-ல bits-ஐ எப்படி represent பண்றோம், operations எப்படி நடக்குது, result எப்படி store ஆகுது என்பதைத்தான் பார்ப்போம்.

Digital circuit படிக்கும்போது [Voltage](https://en.wikipedia.org/wiki/Voltage), [current](https://en.wikipedia.org/wiki/Electric_current) ரெண்டும் வரும். Voltage என்பது electrical potential difference; current என்பது electric charge-வோட flow. குறிப்பிட்ட voltage ranges மூலம் circuit `0`, `1` logic levels-ஐ represent பண்ணும். Electrical signal மூலம் control பண்ணக்கூடிய switch மாதிரி transistor-ஐ பயன்படுத்தலாம். Transistors-ஐ சில விதங்கள்ல connect பண்ணா NAND, AND, XOR மாதிரி [logic gates](https://en.wikipedia.org/wiki/Logic_gate) கிடைக்கும். ஒவ்வொரு gate-வோட input என்னவோ அதைப் பொறுத்து output வரும்.

ஒவ்வொரு logic gate-உம் சின்ன operation தான் பண்ணும். ஆனா gates-ஐ இணைக்கும்போது computer-க்கு பயன்படுற பெரிய operations உருவாக்கலாம். உதாரணத்துக்கு four-bit adder, ரெண்டு binary values-ஐ add பண்ணும்; ஒரு position-ல carry வந்தா அடுத்த bit-க்கு அனுப்பும்:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

இது ஒரு [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic). அந்த நேரத்துல circuit-க்கு கொடுக்கிற inputs-ஐ வைத்து output கிடைக்கும். CPU-ல [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) arithmetic, logic operations பண்ண இப்படிப்பட்ட circuits இருக்கு. ஆனா ஒரு calculation-வோட result அடுத்த operation-க்கு தேவைப்பட்டா அதை எங்காவது சேமிச்சு வைக்கணும் இல்லையா?

அங்க தான் [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) பயன்படும்; இவற்றால் state வைத்திருக்க முடியும். ஒரு [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) ஒரு bit-ஐ hold பண்ணும். பல flip-flops சேர்த்தா பல bits store பண்ணுற register கிடைக்கும். [clock signal](https://en.wikipedia.org/wiki/Clock_signal)-வோட edge வரும்போது register ALU result-ஐ store பண்ணலாம். அடுத்த operation-க்கு அந்த result தேவைப்பட்டா register-ல கிடைக்கும்.

அடுத்து போறதுக்கு முன்னாடி இதெல்லாம் புரிஞ்சிருக்கிறதா பாருங்க:

- Binary numbers, basic logic gates
- Gates சேர்ந்து adder, combinational circuits எப்படி உருவாகுது
- Combinational, sequential circuits வித்தியாசம்; registers, clocks

இதெல்லாம் [computer fundamentals](2-computer-fundamentals.md), assembly, C-ல திரும்ப வரும். Nand2Tetris ஆரம்ப projects-ல logic gates, arithmetic, memory கத்துக்கலாம். Electrical circuits, transistor-level design மேல ஆர்வம் இருந்தா பின்னாடி இன்னும் ஆழமா படிக்கலாம்.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
