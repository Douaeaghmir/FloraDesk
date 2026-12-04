export function paginationPlant(plants,current, NumOfPage)
{
    const start = (current - 1) * NumOfPage;

    const end = start + NumOfPage
    
    return plants.slice(start , end);
}