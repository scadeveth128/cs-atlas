#include <iostream>
#include <list>
#include <iterator>
void print(const std::list<char>& xs){
    for(char x:xs) std::cout<<x<<' ';
    std::cout<<'\n';
}
int main(){
    std::list<char> xs{'A','B','C','D'};
    auto c=std::next(xs.begin(),2);
    xs.splice(xs.begin(),xs,c); // c 仍指向 C
    print(xs);
    xs.push_back('E');
    auto next=xs.erase(c); // 此后不能再读取 c
    print(xs);
    if(next!=xs.end()) std::cout<<*next<<'\n';
}
