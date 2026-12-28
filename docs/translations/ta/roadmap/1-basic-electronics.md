## 1. Basic Electronics

Hardware-உடன் நெருக்கமாக வேலை செய்யும் software எழுதப் போகிறீர்கள் — அதனால் hardware உள்ளே எப்படி இயங்குகிறது என்பதை ஓரளவு தெரிந்துகொண்டால் போதும். சொந்தமாக processor வடிவமைக்கும் அளவுக்கு electrical engineering படிக்கத் தேவையில்லை. Bits-ஐ electronic components எப்படி represent செய்கின்றன, அவற்றில் operations எப்படி நடக்கின்றன, முடிவுகளை எப்படிச் சேமிக்க முடிகிறது — இதை மட்டும் புரிந்துகொண்டால் போதும்.

Digital circuits படிக்கும்போது [Voltage](https://en.wikipedia.org/wiki/Voltage), [current](https://en.wikipedia.org/wiki/Electric_current) என்ற இரண்டு சொற்களை அடிக்கடி பார்ப்பீர்கள். Voltage என்றால் இரண்டு புள்ளிகளுக்கு இடையிலான electric potential difference; current என்றால் electric charge பாய்வது. குறிப்பிட்ட voltage ranges-ஐ digital circuit `0`, `1` என்று எடுத்துக்கொள்கிறது. Transistors-ஐ electrical signal மூலம் இயக்கப்படும் switches போலப் பயன்படுத்தலாம். அவற்றை வெவ்வேறு விதமாக இணைத்தால்தான் NAND, AND, XOR போன்ற [logic gates](https://en.wikipedia.org/wiki/Logic_gate) உருவாகின்றன. ஒவ்வொரு gate-இன் output-உம் அதற்கு வரும் inputs-ஐப் பொறுத்தே இருக்கும்.

தனியாக ஒரு logic gate சின்ன வேலைதான் செய்யும். ஆனால் பல gates-ஐ இணைத்தால் பயனுள்ள கணக்கீடுகளைச் செய்யலாம். உதாரணமாக, four-bit adder இரண்டு binary எண்களைக் கூட்டுகிறது. ஒரு bit position-இல் கூட்டும்போது carry வந்தால், அது அடுத்த position-க்குப் போய்விடும்:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

இது ஒரு [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic) — அதாவது இப்போது கொடுக்கிற inputs மட்டுமே output-ஐ முடிவு செய்யும். CPU-இன் [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) இந்த மாதிரியான circuits-ஐ வைத்துத்தான் arithmetic மற்றும் logical operations செய்கிறது. ஒரு கணக்கீட்டின் result அடுத்த கணக்கீட்டிற்குத் தேவைப்பட்டால், அதைச் சேமித்து வைக்கவும் ஒரு இடம் வேண்டும்.

அதற்குத்தான் [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) பயன்படுகின்றன. இவற்றால் முந்தைய நிலையை — அதாவது state-ஐ — சேமித்து வைக்க முடியும். ஒரு [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) ஒரு bit-ஐ வைத்திருக்கும்; பல flip-flops-ஐச் சேர்த்தால் பல bits சேமிக்கும் register கிடைக்கும். [clock signal](https://en.wikipedia.org/wiki/Clock_signal)-இன் ஒரு edge வரும்போது, ALU-வின் result-ஐ register சேமித்து வைத்துக்கொள்ளலாம். பிறகு அடுத்த operation அந்த value-வை register-இலிருந்து எடுத்துப் பயன்படுத்தும். இப்படித்தான் ஒரு கணக்கீட்டின் result அடுத்ததில் பயன்படுகிறது.

அடுத்த பகுதிக்குப் போவதற்கு முன் இந்த விஷயங்களைத் தெளிவாகப் புரிந்துகொள்ளுங்கள்:

- Binary எண்கள் மற்றும் அடிப்படை logic gates
- Gates-ஐ இணைத்து adder போன்ற combinational circuits உருவாக்குவது
- Combinational மற்றும் sequential circuits-க்கு இடையிலான வேறுபாடு, registers, clocks

இந்தக் கருத்துகள் [computer fundamentals](2-computer-fundamentals.md), assembly, C படிக்கும்போது மீண்டும் மீண்டும் வரும். Nand2Tetris-இன் ஆரம்ப projects செய்தால் logic gates, arithmetic, memory எல்லாம் எளிதாகப் புரியும். ஆர்வம் இருந்தால் பின்னால் electrical circuits, transistor-level design பற்றியும் ஆழமாகப் படிக்கலாம்.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
