#include <iostream>
#include <memory>
#include <utility>
struct Node {
    int key;
    std::unique_ptr<Node> left,right;
    explicit Node(int k):key(k){}
};
using Ptr=std::unique_ptr<Node>;
void insert(Ptr& u,int k){
    if(!u) u=std::make_unique<Node>(k);
    else if(k<u->key) insert(u->left,k);
    else if(k>u->key) insert(u->right,k);
}
bool find(const Node* u,int k){
    while(u && u->key!=k)
        u=k<u->key ? u->left.get() : u->right.get();
    return u!=nullptr;
}
void erase(Ptr& u,int k){
    if(!u) return;
    if(k<u->key) erase(u->left,k);
    else if(k>u->key) erase(u->right,k);
    else if(!u->left || !u->right){
        // 先独立保存孩子的所有权，再销毁当前节点
        Ptr next=std::move(u->left ? u->left : u->right);
        u=std::move(next);
    }else{
        auto s=u->right.get();
        while(s->left) s=s->left.get();
        u->key=s->key;
        erase(u->right,s->key);
    }
}
void walk(const Ptr& u){
    if(!u) return;
    walk(u->left);
    std::cout<<u->key<<' ';
    walk(u->right);
}
int main(){
    Ptr root;
    for(int k:{8,3,10,1,6,14,4,9}) insert(root,k);
    std::cout<<find(root.get(),4)<<'\n';
    erase(root,8);
    walk(root);
}
