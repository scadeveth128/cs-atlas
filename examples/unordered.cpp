#include <iostream>
#include <unordered_map>
#include <string>
#include <vector>
int main(){
    std::vector<std::string> words{"cat","dog","cat","owl"};
    std::unordered_map<std::string,int> counts;
    for(const auto& word:words) ++counts[word];
    // 固定查询顺序，不依赖容器遍历顺序
    for(auto word:{"cat","dog","owl"}) std::cout<<counts.at(word)<<' ';
    std::cout<<'\n'<<(counts.find("fox")==counts.end())<<' '<<counts.size()<<'\n';
}
