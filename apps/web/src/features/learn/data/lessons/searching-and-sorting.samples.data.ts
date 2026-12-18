import type { LessonCodeSample } from '../../interfaces/lesson.interface';

export const LINEAR_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static int linearSearch(int[] a, int target) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {7, 3, 9, 4, 6};
        System.out.println("Found at index " + linearSearch(a, 4));
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> a = {7, 3, 9, 4, 6};
    cout << "Found at index " << linearSearch(a, 4) << endl;
    return 0;
}`,
    Python: `def linear_search(a, target):
    for i in range(len(a)):
        if a[i] == target:
            return i
    return -1


a = [7, 3, 9, 4, 6]
print("Found at index", linear_search(a, 4))`,
  },
  output: 'Found at index 3',
};

export const BINARY_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static int binarySearch(int[] a, int target) {
        int low = 0, high = a.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {3, 8, 12, 19, 25, 31, 40};
        System.out.println("Found at index " + binarySearch(a, 31));
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& a, int target) {
    int low = 0, high = (int)a.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> a = {3, 8, 12, 19, 25, 31, 40};
    cout << "Found at index " << binarySearch(a, 31) << endl;
    return 0;
}`,
    Python: `def binary_search(a, target):
    low, high = 0, len(a) - 1
    while low <= high:
        mid = (low + high) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1


a = [3, 8, 12, 19, 25, 31, 40]
print("Found at index", binary_search(a, 31))`,
  },
  output: 'Found at index 5',
};

export const BUBBLE_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static void bubbleSort(int[] a) {
        for (int end = a.length - 1; end > 0; end--) {
            boolean swapped = false;
            for (int i = 0; i < end; i++) {
                if (a[i] > a[i + 1]) {
                    int temp = a[i];
                    a[i] = a[i + 1];
                    a[i + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) return;
        }
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 6};
        bubbleSort(a);
        for (int value : a) System.out.print(value + " ");
        System.out.println();
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& a) {
    for (int end = (int)a.size() - 1; end > 0; end--) {
        bool swapped = false;
        for (int i = 0; i < end; i++) {
            if (a[i] > a[i + 1]) {
                swap(a[i], a[i + 1]);
                swapped = true;
            }
        }
        if (!swapped) return;
    }
}

int main() {
    vector<int> a = {5, 2, 8, 1, 6};
    bubbleSort(a);
    for (int value : a) cout << value << " ";
    cout << endl;
    return 0;
}`,
    Python: `def bubble_sort(a):
    for end in range(len(a) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        if not swapped:
            return


a = [5, 2, 8, 1, 6]
bubble_sort(a)
print(*a)`,
  },
  output: '1 2 5 6 8',
};

export const SELECTION_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static void selectionSort(int[] a) {
        for (int start = 0; start < a.length - 1; start++) {
            int smallest = start;
            for (int i = start + 1; i < a.length; i++) {
                if (a[i] < a[smallest]) smallest = i;
            }
            int temp = a[start];
            a[start] = a[smallest];
            a[smallest] = temp;
        }
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 6};
        selectionSort(a);
        for (int value : a) System.out.print(value + " ");
        System.out.println();
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& a) {
    for (int start = 0; start < (int)a.size() - 1; start++) {
        int smallest = start;
        for (int i = start + 1; i < (int)a.size(); i++) {
            if (a[i] < a[smallest]) smallest = i;
        }
        swap(a[start], a[smallest]);
    }
}

int main() {
    vector<int> a = {5, 2, 8, 1, 6};
    selectionSort(a);
    for (int value : a) cout << value << " ";
    cout << endl;
    return 0;
}`,
    Python: `def selection_sort(a):
    for start in range(len(a) - 1):
        smallest = start
        for i in range(start + 1, len(a)):
            if a[i] < a[smallest]:
                smallest = i
        a[start], a[smallest] = a[smallest], a[start]


a = [5, 2, 8, 1, 6]
selection_sort(a)
print(*a)`,
  },
  output: '1 2 5 6 8',
};

export const INSERTION_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int current = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > current) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = current;
        }
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 6};
        insertionSort(a);
        for (int value : a) System.out.print(value + " ");
        System.out.println();
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& a) {
    for (int i = 1; i < (int)a.size(); i++) {
        int current = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > current) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = current;
    }
}

int main() {
    vector<int> a = {5, 2, 8, 1, 6};
    insertionSort(a);
    for (int value : a) cout << value << " ";
    cout << endl;
    return 0;
}`,
    Python: `def insertion_sort(a):
    for i in range(1, len(a)):
        current = a[i]
        j = i - 1
        while j >= 0 and a[j] > current:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = current


a = [5, 2, 8, 1, 6]
insertion_sort(a)
print(*a)`,
  },
  output: '1 2 5 6 8',
};

export const MERGE_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static void mergeSort(int[] a, int low, int high) {
        if (low >= high) return;
        int mid = low + (high - low) / 2;
        mergeSort(a, low, mid);
        mergeSort(a, mid + 1, high);

        int[] merged = new int[high - low + 1];
        int left = low, right = mid + 1;
        for (int k = 0; k < merged.length; k++) {
            if (right > high || (left <= mid && a[left] <= a[right])) merged[k] = a[left++];
            else merged[k] = a[right++];
        }
        for (int k = 0; k < merged.length; k++) a[low + k] = merged[k];
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 6};
        mergeSort(a, 0, a.length - 1);
        for (int value : a) System.out.print(value + " ");
        System.out.println();
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

void mergeSort(vector<int>& a, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(a, low, mid);
    mergeSort(a, mid + 1, high);

    vector<int> merged;
    int left = low, right = mid + 1;
    while (left <= mid || right <= high) {
        if (right > high || (left <= mid && a[left] <= a[right])) merged.push_back(a[left++]);
        else merged.push_back(a[right++]);
    }
    for (int k = 0; k < (int)merged.size(); k++) a[low + k] = merged[k];
}

int main() {
    vector<int> a = {5, 2, 8, 1, 6};
    mergeSort(a, 0, (int)a.size() - 1);
    for (int value : a) cout << value << " ";
    cout << endl;
    return 0;
}`,
    Python: `def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])

    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]


a = [5, 2, 8, 1, 6]
a = merge_sort(a)
print(*a)`,
  },
  output: '1 2 5 6 8',
};

export const QUICK_SAMPLE: LessonCodeSample = {
  code: {
    Java: `public class Main {
    static void quickSort(int[] a, int low, int high) {
        if (low >= high) return;
        int pivot = a[high];
        int wall = low;
        for (int i = low; i < high; i++) {
            if (a[i] < pivot) {
                swap(a, i, wall);
                wall++;
            }
        }
        swap(a, wall, high);
        quickSort(a, low, wall - 1);
        quickSort(a, wall + 1, high);
    }

    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 6};
        quickSort(a, 0, a.length - 1);
        for (int value : a) System.out.print(value + " ");
        System.out.println();
    }
}`,
    'C++': `#include <iostream>
#include <vector>
using namespace std;

void quickSort(vector<int>& a, int low, int high) {
    if (low >= high) return;
    int pivot = a[high];
    int wall = low;
    for (int i = low; i < high; i++) {
        if (a[i] < pivot) {
            swap(a[i], a[wall]);
            wall++;
        }
    }
    swap(a[wall], a[high]);
    quickSort(a, low, wall - 1);
    quickSort(a, wall + 1, high);
}

int main() {
    vector<int> a = {5, 2, 8, 1, 6};
    quickSort(a, 0, (int)a.size() - 1);
    for (int value : a) cout << value << " ";
    cout << endl;
    return 0;
}`,
    Python: `def quick_sort(a, low, high):
    if low >= high:
        return
    pivot = a[high]
    wall = low
    for i in range(low, high):
        if a[i] < pivot:
            a[i], a[wall] = a[wall], a[i]
            wall += 1
    a[wall], a[high] = a[high], a[wall]
    quick_sort(a, low, wall - 1)
    quick_sort(a, wall + 1, high)


a = [5, 2, 8, 1, 6]
quick_sort(a, 0, len(a) - 1)
print(*a)`,
  },
  output: '1 2 5 6 8',
};
