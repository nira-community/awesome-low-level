## 5. Data Structures & Algorithms கத்துக்கோங்க

C-ல கொஞ்சம் programs எழுதிப் பழகிய பிறகு [data structures](https://en.wikipedia.org/wiki/Data_structure), [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA) ஆரம்பிங்க. Program-ல data-வை எப்படிச் சேமிக்கிறது, அந்த data மேல operation எப்படி பண்ணுறதுன்னு பல choices இருக்கும். Data அளவு அதிகமாகும்போது இந்த choices முக்கியமா மாறும்.

[arrays](https://en.wikipedia.org/wiki/Array_(data_structure)), [linked lists](https://en.wikipedia.org/wiki/Linked_list)-ல ஆரம்பிப்போம். ரெண்டுலயும் ஒரே எண்ணிக்கையில elements இருக்கு; எல்லாத்தையும் ஒவ்வொண்ணா படிக்கணும். Array elements memory-ல தொடர்ச்சியா இருக்கும். CPU cache-க்கு ஒரு பகுதி data fetch பண்ணும்போது அடுத்த iterations-க்கு தேவையான elements-உம் கிடைக்க வாய்ப்பு அதிகம். Linked list-ல ஒவ்வொரு node-ல இருந்தும் pointer வழியா அடுத்த node-க்கு போணும்; அது memory-ல பக்கத்துல இருக்கும்னு உறுதியில்லை. Elements எண்ணிக்கை ஒரே மாதிரி இருந்தாலும் access பண்ணுற நேரத்துல பெரிய வித்தியாசம் இருக்கலாம்.

அதோட [searching](https://en.wikipedia.org/wiki/Search_algorithm), [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm)-வோட basic forms, [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) மாதிரி algorithms கத்துக்கோங்க. [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science))-உம் நல்லா புரிஞ்சுக்கோங்க; பின்னாடி பல topics அதன் மேல தான் build ஆகும்.

Basics practice பண்ணியதும் [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), [hash tables](https://en.wikipedia.org/wiki/Hash_table); அப்புறம் [trees](https://en.wikipedia.org/wiki/Binary_tree), [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal); அதைத் தொடர்ந்து [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)), [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)) என்று போங்க. ரொம்ப involved topics-ஐ பின்னாடி வச்சுக்கலாம்.

ஒவ்வொரு topic-க்கும் சின்ன problems solve பண்ணிப் பாருங்க. Solution மனப்பாடம் செய்யாம அது ஏன் வேலை செய்யுது என்று புரிஞ்சுக்க முயற்சி பண்ணுங்க. Problem-solving skills practice-ல தான் வளரும்.

Algorithm படிக்கும்போது input அளவு பெருசானா என்ன ஆகும்னு யோசிங்க. Linear search ஒரு list-ல கடைசி element வரைக்கும் check பண்ண வேண்டி வரலாம். Sorted data-ல binary search ஒவ்வொரு தடவையும் மிச்ச range-ல பாதியை நீக்கும். [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) மூலம் particular computer-ல எத்தனை seconds ஆனதுன்னு சொல்லாம input size பெருசாகும்போது time அல்லது space தேவை எப்படி வளருதுன்னு சொல்ல முடியும்.

ஆனா Big O மட்டும் பார்த்து actual computer-ல எது வேகம்னு சொல்ல முடியாது. Same time complexity உள்ள ரெண்டு algorithms-வோட running time ஒரே asymptotic rate-ல வளரலாம்; data layout, access விதத்துனால ஒண்ணு CPU cache-ஐ நல்லா பயன்படுத்தலாம். Array, linked list example மாதிரி data access cost-உம் முக்கியம். Performance முக்கியம்னா ரெண்டு implementations-ஐயும் ஒரே input-கூட measure பண்ணிப் பாருங்க.

> DSA எந்த language-யும் சார்ந்தது இல்ல. Concepts எந்த language-ல வேண்டுமானாலும் படிக்கலாம். இந்த roadmap low-level programming பற்றியது என்பதால C-ல சொல்லித் தர்ற resources இன்னும் பயனுள்ளதா இருக்கும்.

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
