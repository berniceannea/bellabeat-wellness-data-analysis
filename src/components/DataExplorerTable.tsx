import React, { useState, useMemo } from 'react';
import { 
  FileSpreadsheet, 
  Download, 
  Copy, 
  Check, 
  Search, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  Code,
  Table as TableIcon
} from 'lucide-react';
import { WEEKDAY_DATA, HOURLY_DATA, ACTIVITY_LEVELS, HEADLINE_METRICS } from '../data/bellabeatData';
import { exportToCSV, formatNumber } from '../utils/formatters';

type TableTab = 'weekday' | 'hourly' | 'tiers';

export const DataExplorerTable: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TableTab>('weekday');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<string>('order');
  const [sortAsc, setSortAsc] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showJson, setShowJson] = useState(false);

  // Sorting handler
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Filtered & Sorted Weekday Data
  const sortedWeekdayData = useMemo(() => {
    let list = [...WEEKDAY_DATA];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(d => d.day.toLowerCase().includes(q) || d.marketingOpportunity.toLowerCase().includes(q));
    }
    list.sort((a: any, b: any) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return sortAsc ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
    });
    return list;
  }, [searchTerm, sortField, sortAsc]);

  // Filtered & Sorted Hourly Data
  const sortedHourlyData = useMemo(() => {
    let list = [...HOURLY_DATA];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(d => d.timeLabel.toLowerCase().includes(q) || d.timeOfDay.toLowerCase().includes(q) || d.marketingRecommendation.toLowerCase().includes(q));
    }
    list.sort((a: any, b: any) => {
      const valA = a[sortField] !== undefined ? a[sortField] : a.hour;
      const valB = b[sortField] !== undefined ? b[sortField] : b.hour;
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return sortAsc ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
    });
    return list;
  }, [searchTerm, sortField, sortAsc]);

  // Filtered Activity Levels
  const filteredTiersData = useMemo(() => {
    if (!searchTerm) return ACTIVITY_LEVELS;
    const q = searchTerm.toLowerCase();
    return ACTIVITY_LEVELS.filter(t => t.label.toLowerCase().includes(q) || t.targetCohortAction.toLowerCase().includes(q));
  }, [searchTerm]);

  const handleCopyClipboard = () => {
    let rawText = '';
    if (activeTab === 'weekday') {
      rawText = WEEKDAY_DATA.map(d => `${d.day}\t${d.steps}\t${d.sleepHours}\t${d.stepVarianceFromAvg}%\t${d.marketingOpportunity}`).join('\n');
    } else if (activeTab === 'hourly') {
      rawText = HOURLY_DATA.map(d => `${d.hour}:00\t${d.steps}\t${d.percentageOfDailyTotal}%\t${d.timeOfDay}`).join('\n');
    } else {
      rawText = ACTIVITY_LEVELS.map(t => `${t.label}\t${t.share}%\t${t.targetCohortAction}`).join('\n');
    }
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    if (activeTab === 'weekday') {
      exportToCSV('bellabeat_weekday_data', sortedWeekdayData);
    } else if (activeTab === 'hourly') {
      exportToCSV('bellabeat_hourly_data', sortedHourlyData);
    } else {
      exportToCSV('bellabeat_activity_tiers', ACTIVITY_LEVELS);
    }
  };

  return (
    <div id="data-explorer-table" className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-stone-100 text-stone-700">
              <FileSpreadsheet className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              Raw Data Explorer & Tabular Inspection
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Examine and export exact data points for weekday patterns, 24-hour hourly distributions, and cohort tiers.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setShowJson(!showJson)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
              showJson ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>{showJson ? 'View Table' : 'View JSON'}</span>
          </button>

          <button
            onClick={handleCopyClipboard}
            className="text-xs px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-medium transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-stone-500" />}
            <span>{copied ? 'Copied!' : 'Copy TSV'}</span>
          </button>

          <button
            onClick={handleExport}
            className="text-xs px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-stone-500" />
            <span>Export Table CSV</span>
          </button>
        </div>
      </div>

      {/* Tab Selectors & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
        <div className="flex items-center space-x-1 overflow-x-auto">
          <button
            onClick={() => { setActiveTab('weekday'); setSortField('order'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'weekday' ? 'bg-rose-500 text-white shadow-2xs' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Weekday Activity & Sleep (7)
          </button>
          <button
            onClick={() => { setActiveTab('hourly'); setSortField('hour'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'hourly' ? 'bg-rose-500 text-white shadow-2xs' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            24-Hour Rhythm (24)
          </button>
          <button
            onClick={() => { setActiveTab('tiers'); setSortField('share'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'tiers' ? 'bg-rose-500 text-white shadow-2xs' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Activity Level Tiers (4)
          </button>
        </div>

        {/* Search */}
        <div className="relative min-w-[200px] sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-rose-500 transition-colors"
          />
        </div>
      </div>

      {/* Table / JSON Display */}
      {showJson ? (
        <div className="bg-stone-900 text-stone-200 p-4 sm:p-6 rounded-2xl border border-stone-800 font-mono text-xs overflow-x-auto max-h-[500px]">
          <pre>{JSON.stringify(
            activeTab === 'weekday' ? sortedWeekdayData : activeTab === 'hourly' ? sortedHourlyData : filteredTiersData,
            null,
            2
          )}</pre>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            {activeTab === 'weekday' && (
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('day')}>
                      <div className="flex items-center gap-1">
                        Day {sortField === 'day' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('steps')}>
                      <div className="flex items-center gap-1">
                        Daily Steps {sortField === 'steps' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('sleepHours')}>
                      <div className="flex items-center gap-1">
                        Sleep (Hrs) {sortField === 'sleepHours' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('stepVarianceFromAvg')}>
                      <div className="flex items-center gap-1">
                        Step vs Avg {sortField === 'stepVarianceFromAvg' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4">Day Type</th>
                    <th className="py-3 px-4">Marketing Opportunity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {sortedWeekdayData.map((row) => (
                    <tr key={row.day} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-3 px-4 font-bold text-stone-900">{row.day}</td>
                      <td className="py-3 px-4 font-semibold text-rose-600">{formatNumber(row.steps)}</td>
                      <td className="py-3 px-4 font-semibold text-sky-700">{row.sleepHours} hrs</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-md font-semibold text-[11px] ${
                          row.stepVarianceFromAvg >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {row.stepVarianceFromAvg >= 0 ? `+${row.stepVarianceFromAvg}%` : `${row.stepVarianceFromAvg}%`}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          row.isWeekend ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-600'
                        }`}>
                          {row.isWeekend ? 'Weekend' : 'Weekday'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-stone-600 max-w-sm">{row.marketingOpportunity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'hourly' && (
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('hour')}>
                      <div className="flex items-center gap-1">
                        Hour {sortField === 'hour' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4">Time Window</th>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('steps')}>
                      <div className="flex items-center gap-1">
                        Steps {sortField === 'steps' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4 cursor-pointer hover:text-stone-900" onClick={() => handleSort('percentageOfDailyTotal')}>
                      <div className="flex items-center gap-1">
                        % of Daily {sortField === 'percentageOfDailyTotal' && (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="py-3 px-4">Time of Day</th>
                    <th className="py-3 px-4">Marketing Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {sortedHourlyData.map((row) => (
                    <tr key={row.hour} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-2.5 px-4 font-mono text-stone-500">{row.hour}:00</td>
                      <td className="py-2.5 px-4 font-bold text-stone-900">{row.timeLabel}</td>
                      <td className="py-2.5 px-4 font-bold text-rose-600">{formatNumber(row.steps)}</td>
                      <td className="py-2.5 px-4 font-medium text-stone-600">{row.percentageOfDailyTotal}%</td>
                      <td className="py-2.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          row.isPeak ? 'bg-rose-100 text-rose-800 font-bold' : 'bg-stone-100 text-stone-600'
                        }`}>
                          {row.timeOfDay} {row.isPeak && '🔥'}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-stone-600 max-w-sm">{row.marketingRecommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'tiers' && (
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Tier Name</th>
                    <th className="py-3 px-4">Daily Step Range</th>
                    <th className="py-3 px-4">Share of Total Days</th>
                    <th className="py-3 px-4">Cohort Classification</th>
                    <th className="py-3 px-4">Marketing Cohort Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredTiersData.map((tier) => (
                    <tr key={tier.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-3 px-4 font-bold text-stone-900 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                        {tier.label}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-stone-700">{tier.range}</td>
                      <td className="py-3 px-4 font-extrabold text-base text-stone-900">{tier.share}%</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: tier.color }}>
                          {tier.marketingCategory}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-stone-700 max-w-md">{tier.targetCohortAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
