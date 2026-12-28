## 5. Data Structures & Algorithms கற்றுக்கொள்ளுங்கள்

சில C programs எழுதிப் பழகிய பிறகு, [data structures](https://en.wikipedia.org/wiki/Data_structure) மற்றும் [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA) கற்றுக்கொள்ளலாம். ஒரு program பயன்படுத்தும் data-வை எப்படி அமைப்பது, அந்த data-வில் ஒரு operation-ஐ எந்த வழியில் செய்வது என்பதற்குப் பல தேர்வுகள் இருக்கும். Data அளவு பெரிதாகும்போது, இந்தத் தேர்வுகள் எவ்வளவு பெரிய வித்தியாசம் ஏற்படுத்துகின்றன என்பது தெளிவாகத் தெரியும்.

[arrays](https://en.wikipedia.org/wiki/Array_(data_structure)), [linked lists](https://en.wikipedia.org/wiki/Linked_list) — இவற்றிலிருந்து தொடங்குங்கள். ஒரே எண்ணிக்கையில் elements இருக்கும் ஒரு array-யையும் linked list-ஐயும் எடுத்துக்கொண்டு, எல்லா elements-ஐயும் வரிசையாகப் படிக்க வேண்டும் என்று வைத்துக்கொள்வோம். Array-இல் elements memory-இல் அடுத்தடுத்து இருக்கும்; அதனால் CPU cache-க்கு data வரும்போதே அடுத்த iterations-க்குத் தேவையான elements-உம் சேர்ந்து வர அதிக வாய்ப்புண்டு. Linked list-இல் ஒவ்வொரு node-இலிருந்தும் pointer வழியாகத்தான் அடுத்த node-க்குப் போக வேண்டும்; அந்த nodes memory-இல் பக்கத்துப் பக்கத்தில் இருக்கும் என்று சொல்ல முடியாது. இரண்டிலும் ஒரே எண்ணிக்கை elements இருந்தாலும், படிக்க ஆகும் நேரம் மாறலாம்.

இதோடு [searching](https://en.wikipedia.org/wiki/Search_algorithm), [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm) அடிப்படைகளான [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) போன்றவற்றையும் கற்றுக்கொள்ளுங்கள். [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science))-ஐயும் நன்றாகப் புரிந்துகொள்ளுங்கள் — அடுத்து வரும் பல தலைப்புகளில் அது பயன்படும்.

இந்த அடிப்படைகளைப் பயிற்சி செய்த பிறகு [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), [hash tables](https://en.wikipedia.org/wiki/Hash_table) படியுங்கள். அதன்பிறகு [trees](https://en.wikipedia.org/wiki/Binary_tree), [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal), பின்னர் [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)), [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)) என்று போகலாம். இன்னும் ஆழமான தலைப்புகளைப் பிறகு பார்த்துக்கொள்ளலாம்.

ஒவ்வொரு தலைப்பிலும் சில சிறிய problems நீங்களே தீர்த்துப் பாருங்கள். தீர்வை மனப்பாடம் செய்வதைவிட அது ஏன் வேலை செய்கிறது என்பதைப் புரிந்துகொள்வதுதான் முக்கியம். அப்படிப் பழகும்போதுதான் problem-solving திறன் வளரும்.

Algorithm படிக்கும்போது, input பெரிதானால் வேலை எவ்வளவு அதிகரிக்கிறது என்று கவனியுங்கள். Linear search-இல் ஒரு பட்டியலில் இருக்கும் ஒவ்வொரு element-ஐயும் பார்க்கும் நிலை வரலாம். Sorted data-இல் binary search ஒவ்வொரு கட்டத்திலும் மீதமுள்ள search range-இல் பாதியைத் தவிர்த்துவிடும். ஒரு குறிப்பிட்ட computer-இல் எத்தனை seconds ஆகும் என்று சொல்லாமல், input அளவுக்கு ஏற்ப time அல்லது space தேவை எப்படி அதிகரிக்கும் என்பதைக் காட்டுவதுதான் [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation).

ஆனால் Big O-வை மட்டும் பார்த்து எந்த implementation வேகமானது என்று சொல்லிவிட முடியாது. ஒரே time complexity கொண்ட இரண்டு algorithms-இன் running time ஒரே asymptotic rate-இல் அதிகரித்தாலும், data layout காரணமாக ஒன்று CPU cache-ஐ இன்னும் சிறப்பாகப் பயன்படுத்தலாம். மேலே பார்த்த array, linked list உதாரணம் போல memory access-க்கு ஆகும் செலவும் முக்கியம். உண்மையிலேயே performance தேவைப்பட்டால், ஒரே input கொடுத்து இரண்டையும் measure செய்து பாருங்கள்.

> DSA எந்த ஒரு programming language-ஐயும் சார்ந்ததில்லை — எந்த மொழியிலும் அதன் கருத்துகளைக் கற்றுக்கொள்ளலாம். ஆனால் இங்கே low-level programming-தான் நோக்கம் என்பதால், C-இல் விளக்கும் resources ரொம்பவே கைகொடுக்கும்.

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
