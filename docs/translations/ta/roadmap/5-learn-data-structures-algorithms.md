## 5. Data Structures & Algorithms கற்றுக்கொள்ளுங்கள்

C-இல் சிறிது programs எழுதிப் பழகிய பிறகு [data structures](https://en.wikipedia.org/wiki/Data_structure), [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA) தொடங்குங்கள். Program-இல் data-வை எப்படிச் சேமிப்பது, அந்த data மீது operation எப்படி செய்வது என்று பல தேர்வுகள் இருக்கும். Data அளவு அதிகமாகும்போது இந்த தேர்வுகள் முக்கியமாக மாறும்.

[arrays](https://en.wikipedia.org/wiki/Array_(data_structure)), [linked lists](https://en.wikipedia.org/wiki/Linked_list)-இல் ஆரம்பிப்போம். இரண்டிலும் ஒரே எண்ணிக்கையில் elements இருக்கிறது; அனைத்தையும் ஒவ்வொன்றாக படிக்க வேண்டும். Array elements memory-இல் தொடர்ச்சியாக இருக்கும். CPU cache-க்கு ஒரு பகுதி data fetch செய்யும்போது அடுத்த iterations-க்கு தேவையான elements-உம் கிடைக்க வாய்ப்பு அதிகம். Linked list-இல் ஒவ்வொரு node-இல் இருந்தும் pointer வழியாக அடுத்த node-க்கு செல்ல வேண்டும்; அது memory-இல் அருகில் இருக்கும் என்று உறுதியில்லை. Elements எண்ணிக்கை ஒரே விதமாக இருந்தாலும் access செய்யும் நேரத்தில் பெரிய வித்தியாசம் இருக்கலாம்.

அவற்றுடன் [searching](https://en.wikipedia.org/wiki/Search_algorithm), [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm)-இன் basic forms, [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) போன்ற algorithms கற்றுக்கொள்ளுங்கள். [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science))-உம் நன்றாகப் புரிந்துகொள்ளுங்கள்; பின்னர் பல தலைப்புகள் அதன் அடிப்படையில்தான் build ஆகும்.

அடிப்படைகள் practice செய்ததும் [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), [hash tables](https://en.wikipedia.org/wiki/Hash_table); பிறகு [trees](https://en.wikipedia.org/wiki/Binary_tree), [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal); அதைத் தொடர்ந்து [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)), [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)) என்று செல்லுங்கள். மிகவும் involved தலைப்புகளை பின்னர் வைத்துக்கலாம்.

ஒவ்வொரு தலைப்பிற்கும் சிறிய சிக்கல்கள் solve செய்து பாருங்கள். Solution மனப்பாடம் செய்யாமல் அது ஏன் வேலை செய்கிறது என்று புரிந்துகொள்ள முயற்சி செய்யுங்கள். Problem-solving skills practice-இல் தான் வளரும்.

Algorithm படிக்கும்போது input அளவு பெரிதானால் என்ன ஆகும் என்று யோசியுங்கள். Linear search ஒரு list-இல் கடைசி element வரை check செய்ய வேண்டி வரலாம். Sorted data-இல் binary search ஒவ்வொரு முறையும் மீதமுள்ள range-இல் பாதியை நீக்கும். [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) மூலம் குறிப்பிட்ட computer-இல் எத்தனை seconds ஆனது என்று சொல்லாம input size பெரிதாகும்போது time அல்லது space தேவை எப்படி வளர்கிறது என்று சொல்ல முடியும்.

ஆனால் Big O மட்டும் பார்த்து உண்மையான computer-இல் எது வேகம் என்று சொல்ல முடியாது. Same time complexity உள்ள இரண்டு algorithms-இன் running time ஒரே asymptotic rate-இல் வளரலாம்; data layout, access விதத்தால் ஒன்று CPU cache-ஐ நன்றாக பயன்படுத்தலாம். Array, linked list example போன்ற data access cost-உம் முக்கியம். Performance முக்கியமாக இருந்தால் இரண்டு implementations-ஐயும் ஒரே input-உடன் measure செய்து பாருங்கள்.

> DSA எந்த language-யும் சார்ந்தது இல்லை. Concepts எந்த language-இல் வேண்டுமானாலும் படிக்கலாம். இந்த roadmap low-level programming பற்றியது என்பதால் C-இல் சொல்லித் தரும் resources இன்னும் பயனுள்ளதாக இருக்கும்.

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
