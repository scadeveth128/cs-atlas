#include <iostream>
#include <queue>
#include <string>
struct Node { char key; Node *left=nullptr,*right=nullptr; };
void walk(Node* u,int mode,std::string& out){
    if(!u) return;
    if(mode==0) out+=u->key;
    walk(u->left,mode,out);
    if(mode==1) out+=u->key;
    walk(u->right,mode,out);
    if(mode==2) out+=u->key;
}
void print(const std::string& s){
    for(char x:s) std::cout<<x<<' ';
    std::cout<<'\n';
}
int main(){
    Node d{'D'},e{'E'},b{'B',nullptr,&d},c{'C',&e,nullptr},a{'A',&b,&c};
    for(int i=0;i<3;++i){
        std::string order;
        walk(&a,i,order);
        print(order);
    }
    std::queue<Node*> q;
    q.push(&a);
    std::string order;
    while(!q.empty()){
        Node* u=q.front(); q.pop();
        order+=u->key;
        // 只加入存在的孩子，保持从左到右
        if(u->left) q.push(u->left);
        if(u->right) q.push(u->right);
    }
    print(order);
}
