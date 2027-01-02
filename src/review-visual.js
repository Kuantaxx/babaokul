// Keep the central cross flush with all four edges of the flag, including in print.
{
 const item=bank['SB.5.2.4'].items[8]
 const fig=item.fig+'_review'
 figs[fig]=figs[item.fig].replace('d="M71 6v84M8 48H134"', 'd="M71 6v84M8 48H134" stroke-linecap="butt"')
 reviewWritten('SB.5.2.4_8',{fig})
}
