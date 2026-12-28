## 5. Data Structures & Algorithms கற்றுக்கொள்ளுங்கள்

சில C programs எழுதப் பழகிய பிறகு [data structures](https://en.wikipedia.org/wiki/Data_structure), [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA) கற்றுக்கொள்ளலாம். ஒரு program பயன்படுத்தும் data-வை எவ்வாறு அமைப்பது, அந்த data மீது செய்ய வேண்டிய operation-ஐ எந்த முறையில் செய்வது என்பதற்கு பல வழிகள் இருக்கும். Data அளவு அதிகரிக்கும்போது இந்தத் தேர்வுகளின் விளைவுகள் முக்கியமாகும்.

[arrays](https://en.wikipedia.org/wiki/Array_(data_structure)), [linked lists](https://en.wikipedia.org/wiki/Linked_list) ஆகியவற்றிலிருந்து தொடங்குங்கள். ஒரே எண்ணிக்கையிலான elements கொண்ட array மற்றும் linked list-இல் ஒவ்வொரு element-ஐயும் வரிசையாகப் படிக்க வேண்டும் என்று வைத்துக்கொள்வோம். Array-இன் elements memory-இல் தொடர்ச்சியாக இருப்பதால் CPU cache-க்கு data கொண்டுவரும்போது அடுத்த iterations-க்குத் தேவையான elements-உம் கிடைக்க வாய்ப்புள்ளது. Linked list-இல் ஒவ்வொரு node-இலிருந்தும் pointer வழியாக அடுத்த node-க்குச் செல்ல வேண்டும். அந்த nodes memory-இல் அருகருகே இருக்கும் என்று உறுதியில்லை. இரண்டிலும் ஒரே எண்ணிக்கையிலான elements இருந்தாலும் படிக்கத் தேவைப்படும் நேரம் மாறலாம்.

அவற்றுடன் [searching](https://en.wikipedia.org/wiki/Search_algorithm), [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm) ஆகியவற்றின் அடிப்படை முறைகளான [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) ஆகியவற்றைக் கற்றுக்கொள்ளுங்கள். [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science))-ஐயும் நன்றாகப் புரிந்துகொள்ளுங்கள்; பல அடுத்த தலைப்புகள் அதைப் பயன்படுத்துகின்றன.

அடிப்படை data structures, algorithms பயிற்சி செய்த பின் [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), [hash tables](https://en.wikipedia.org/wiki/Hash_table) படியுங்கள். அதன் பிறகு [trees](https://en.wikipedia.org/wiki/Binary_tree), [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal); பின்னர் [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)), [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)). மிகவும் ஆழமான தலைப்புகளைப் பின்னர் படிக்கலாம்.

ஒவ்வொரு தலைப்பிலும் சில சிறிய problems நீங்களே தீர்த்துப் பாருங்கள். தீர்வை மனப்பாடம் செய்வதைவிட அது ஏன் வேலை செய்கிறது என்று புரிந்துகொள்வது முக்கியம். இதன் மூலமே problem-solving திறன் வளரும்.

Algorithm படிக்கும்போது input பெரிதானால் எவ்வளவு வேலை அதிகரிக்கிறது என்று பாருங்கள். Linear search ஒரு பட்டியலில் இருக்கும் ஒவ்வொரு element-ஐயும் பார்க்க வேண்டியிருக்கலாம். Sorted data-இல் binary search ஒவ்வொரு கட்டத்திலும் மீதமுள்ள search range-இன் பாதியைத் தவிர்க்கிறது. [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) என்பது ஒரு குறிப்பிட்ட computer-இல் எத்தனை seconds ஆகும் என்று சொல்லாமல், input அளவிற்கு ஏற்ப time அல்லது space தேவை எப்படி அதிகரிக்கும் என்பதைக் குறிப்பிடும் முறை.

Big O மட்டும் வைத்து எந்த implementation வேகமானது என்று கூற முடியாது. ஒரே time complexity கொண்ட algorithms-இன் running time ஒரே asymptotic rate-இல் அதிகரிக்கலாம்; ஆனால் data layout காரணமாக ஒன்று CPU cache-ஐச் சிறப்பாகப் பயன்படுத்தலாம். மேலே உள்ள array மற்றும் linked list உதாரணத்தைப் போல memory access-இன் செலவும் முக்கியம். Performance தேவைப்பட்டால் ஒரே input கொடுத்து இரண்டையும் measure செய்து பாருங்கள்.

> DSA எந்த programming language-ஐயும் சார்ந்ததல்ல. அதன் கருத்துகளை விரும்பிய மொழியில் கற்கலாம். ஆனால் இங்கு low-level programming நோக்கம் என்பதால் C பயன்படுத்தி விளக்கும் resources உங்களுக்கு மிகவும் பயனுள்ளதாக இருக்கும்.

**Resources**

- **[MIT 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)**
- **[CS3 Data Structures & Algorithms](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3/html/index.html)**
- **[Analysis of Algorithms Lectures](https://www3.cs.stonybrook.edu/~skiena/373/videos/)**
- **[Notes on Data Structures and Programming Techniques](https://cs.yale.edu/homes/aspnes/classes/223/notes.html)**
- **[Algorithms for Competitive Programming](https://cp-algorithms.com/)**
- **[Algorithms Design in C](https://www.ime.usp.br/~pf/algorithms/)**
- **[C DSA interactive Suite](https://github.com/darshan2456/C_DSA_interactive_suite)**
- **[Algorithms (Sedgewick & Wayne)](https://algs4.cs.princeton.edu/home/)**
- **[Algorithm Books](https://github.com/0bprashanthc/algorithm-books/tree/master)**
