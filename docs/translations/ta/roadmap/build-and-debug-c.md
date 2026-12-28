### C programs-ஐ build & debug செய்வது

C program வேலை செய்யாதபோது இரண்டு விதமான நிலைகள் ஏற்படலாம். Build-இல் தவறு ஏற்பட்டு executable கிடைக்காமல் போகலாம். அல்லது executable கிடைத்தாலும் அதை இயக்கும்போது எதிர்பார்த்தபடி வேலை செய்யாமல் இருக்கலாம். IDE பயன்படுத்தினாலும் terminal-இல் compiler மற்றும் debugger-ஐ நேரடியாகப் பயன்படுத்தத் தெரிந்துகொள்வது இந்த இரண்டு பிரச்சினைகளையும் புரிந்துகொள்ள உதவும்.

#### Source code-இலிருந்து executable வரை

C source code நேரடியாக executable-ஆக மாறுவதில்லை. முதலில் [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) `#include` போன்ற directives-ஐச் செயல்படுத்துகிறது. பின்னர் compiler அந்த code-ஐ assembly-ஆக மாற்றுகிறது. Assembler assembly-ஐ object file-ஆக மாற்றுகிறது. இறுதியில் [linker](https://en.wikipedia.org/wiki/Linker_(computing)) தேவையான object files மற்றும் libraries-ஐ இணைத்து executable உருவாக்குகிறது.

கீழே உள்ள GCC commands Unix-like terminal-க்கானவை. Windows-இல் WSL அல்லது பொருத்தமான GCC toolchain பயன்படுத்தலாம். முதலில் சிறிய C program-ஐ `main.c` என்ற file-இல் சேமியுங்கள்:

```c
#include <stdio.h>

int main(void) {
    int total = 2 + 3;
    printf("%d\n", total);
    return 0;
}
```

```bash
gcc -E main.c -o main.i  # preprocess
gcc -S main.i -o main.s  # compile to assembly
gcc -c main.s -o main.o  # assemble to an object file
gcc main.o -o main       # link the executable
./main
```

பொதுவாக `gcc main.c -o main` என்ற ஒரே command மூலம் இதே program-ஐ build செய்யலாம். தனித்தனி stages உருவாக்கும் files-ஐப் பார்த்தால் ஒவ்வொரு கட்டத்திலும் என்ன நடக்கிறது என்று தெரியும். குறிப்பாக [Compiler உருவாக்கும் assembly-ஐப் படிப்பது](3-assembly/read-what-the-compiler-writes.md) பகுதியில் உள்ள assembly-ஐப் பாருங்கள்.

Error எந்த stage-இல் ஏற்பட்டது என்று தெரிந்தால் எங்கு தேட வேண்டும் என்று புரியும். உதாரணமாக ஒரு function-ஐ declare செய்து call செய்துள்ளீர்கள் என்றால் compiler அந்த call-ஐ compile செய்ய போதுமான தகவல் பெற்றிருக்கலாம். ஆனால் function-இன் உண்மையான definition object file அல்லது library-இல் உள்ளதா என்று linker கண்டறிய வேண்டும். அது கிடைக்காவிட்டால் source compile ஆனாலும் linker error வரும். Build வெற்றியடைந்தும் output தவறாக இருந்தால் program இயங்கும்போது என்ன நடக்கிறது என்று ஆய்வு செய்ய வேண்டும்.

#### Code-ஐ debug செய்வது

Program என்ன செய்கிறது என்று கண்டறிய பல இடங்களில் values print செய்யலாம். ஆனால் பெரிய பிரச்சினையைக் கண்டறிய ஒவ்வொரு இடத்திலும் print statement எழுதுவதைவிட குறிப்பிட்ட instruction அல்லது source line-இல் program-ஐ நிறுத்தி அதன் state-ஐ ஆய்வு செய்வது உதவும். Debugger இதைச் செய்ய அனுமதிக்கிறது. [call stack](https://en.wikipedia.org/wiki/Call_stack) மூலம் எந்த function calls வழியாக program crash ஆன இடத்திற்கு வந்தது என்பதை அறியலாம்.

Debug information சேர்த்து program-ஐ compile செய்து GDB தொடங்குங்கள்:

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

GDB-இல் பின்வரும் commands பயன்படுத்திப் பாருங்கள்:

```text
break main
run
next
print total
quit
```

Breakpoint காரணமாக GDB `main`-இல் program-ஐ நிறுத்தும். `next` மூலம் ஒவ்வொரு statement-ஆக இயக்கி `total`-க்கு மதிப்பு கொடுக்கும் statement முடியும் வரை செல்லுங்கள். `print` மூலம் variable-இன் மதிப்பைப் பாருங்கள். Calculation-ஐ மாற்றி rebuild செய்து இதே முறையில் சோதியுங்கள்.

> Bug சரிசெய்த பிறகு அதே input-ஐ மீண்டும் சோதியுங்கள். Empty input, ஒரு element மட்டும், program கையாள வேண்டிய அதிகபட்ச value போன்ற cases-ஐயும் சோதியுங்கள். அவற்றை tests-ஆக வைத்திருந்தால் அதே தவறு மீண்டும் ஏற்பட்டால் கண்டுபிடிக்கலாம். Warnings மற்றும் sanitizers பற்றி [C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?](../fundamentals/c/safety.md) பகுதியில் படிக்கலாம்.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
