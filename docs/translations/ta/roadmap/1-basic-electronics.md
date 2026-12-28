## 1. Basic Electronics

Hardware-க்கு நெருக்கமாக software எழுதப் செல்வதால் hardware எப்படி வேலை செய்கிறது என்று சிறிது தெரிந்திருப்பது நல்லது. Electrical engineering முழுமையாகவோ, சொந்த processor design செய்வதோ இப்போது தேவையில்லை. Electronic components-இல் bits-ஐ எப்படி represent செய்கிறோம், operations எப்படி நடக்கிறது, result எப்படி store ஆகிறது என்பதைத்தான் பார்ப்போம்.

Digital circuit படிக்கும்போது [Voltage](https://en.wikipedia.org/wiki/Voltage), [current](https://en.wikipedia.org/wiki/Electric_current) இரண்டும் வரும். Voltage என்பது electrical potential வேறுபாடு; current என்பது electric charge-இன் flow. குறிப்பிட்ட voltage ranges மூலம் circuit `0`, `1` logic levels-ஐ represent செய்யும். Electrical signal மூலம் control செய்யக்கூடிய switch போன்ற transistor-ஐ பயன்படுத்தலாம். Transistors-ஐ சில விதங்களில் connect செய்தால் NAND, AND, XOR போன்ற [logic gates](https://en.wikipedia.org/wiki/Logic_gate) கிடைக்கும். ஒவ்வொரு gate-இன் input என்னவோ அதைப் பொறுத்து output வரும்.

ஒவ்வொரு logic gate-உம் சிறிய operation தான் செய்யும். ஆனால் gates-ஐ இணைக்கும்போது computer-க்கு பயன்படும் பெரிய operations உருவாக்கலாம். உதாரணத்திற்கு four-bit adder, இரண்டு binary values-ஐ add செய்யும்; ஒரு position-இல் carry வந்தால் அடுத்த bit-க்கு அனுப்பும்:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

இது ஒரு [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic). அந்த நேரத்தில் circuit-க்கு கொடுக்கும் inputs-ஐ வைத்து output கிடைக்கும். CPU-இல் [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) arithmetic, logic operations செய்ய இப்படிப்பட்ட circuits இருக்கிறது. ஆனால் ஒரு calculation-இன் result அடுத்த operation-க்கு தேவைப்பட்டால் அதை எங்காவது சேமித்து வைக்க வேண்டும் அல்லவா?

அங்கு தான் [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) பயன்படும்; இவற்றால் state வைத்திருக்க முடியும். ஒரு [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) ஒரு bit-ஐ hold செய்யும். பல flip-flops சேர்த்தால் பல bits store செய்யும் register கிடைக்கும். [clock signal](https://en.wikipedia.org/wiki/Clock_signal)-இன் edge வரும்போது register ALU result-ஐ store செய்யலாம். அடுத்த operation-க்கு அந்த result தேவைப்பட்டால் register-இல் கிடைக்கும்.

அடுத்து செல்வதற்கு முன்பு இவை அனைத்தும் புரிந்திருக்கிறதா பாருங்கள்:

- Binary numbers, basic logic gates
- Gates சேர்ந்து adder, combinational circuits எப்படி உருவாகிறது
- Combinational, sequential circuits வித்தியாசம்; registers, clocks

இவை அனைத்தும் [computer fundamentals](2-computer-fundamentals.md), assembly, C-இல் மீண்டும் வரும். Nand2Tetris ஆரம்ப projects-இல் logic gates, arithmetic, memory கற்றுக்கொள்ளலாம். Electrical circuits, transistor-level design மீது ஆர்வம் இருந்தால் பின்னர் இன்னும் ஆழமாகப் படிக்கலாம்.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
