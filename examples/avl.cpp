#include <array>
#include <algorithm>
#include <cassert>
#include <iostream>
#include <memory>
#include <utility>
struct Node;
using Tree=std::unique_ptr<Node>; // 每棵子树只有一个所有者
struct Node {
    int key,h=1;
    Tree left,right;
    explicit Node(int x):key(x){}
};
int height(const Tree& t) { return t?t->h:0; }
void update(Node& t) { t.h=1+std::max(height(t.left),height(t.right)); }
void right(Tree& t) {
    auto p=std::move(t->left);
    t->left=std::move(p->right); // 中间子树不能丢
    update(*t);                 // 先算降下去的旧根
    p->right=std::move(t);
    update(*p);
    t=std::move(p);             // 调用者的根指针也要变
}
void left(Tree& t) {
    auto p=std::move(t->right);
    t->right=std::move(p->left);
    update(*t);
    p->left=std::move(t);
    update(*p);
    t=std::move(p);
}
void insert(Tree& t,int x) {
    if (!t) { t=std::make_unique<Node>(x); return; }
    if (x<t->key) insert(t->left,x);
    else if (x>t->key) insert(t->right,x);
    else return; // 这里实现集合，重复键不新建节点
    update(*t);
    int b=height(t->left)-height(t->right);
    if (b>1) {
        if (x>t->left->key) left(t->left); // LR 先拉直
        right(t);
    } else if (b< -1) {
        if (x<t->right->key) right(t->right);
        left(t);
    }
}
int main() {
    for (auto keys : {std::array<int,3>{30,20,10}, {10,20,30}, {30,10,20}, {10,30,20}}) {
        Tree root;
        for (int x:keys) insert(root,x);
        insert(root,20);
        assert(root->h==2 && root->left->key==10 && root->right->key==30);
        std::cout<<root->key<<' ';
    }
}
