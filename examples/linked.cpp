#include <iostream>
struct Node { int value; Node* next; };
int main() {
    Node c{30, nullptr}, b{20, &c}, a{10, &b};
    Node x{99, nullptr};
    x.next = b.next; // 先保留原后继
    b.next = &x;    // 再将前驱连到新节点
    for (Node* p = &a; p; p = p->next)
        std::cout << p->value << ' ';
    // 删除 x：节点均为自动对象，无需 delete
    b.next = x.next;
}
