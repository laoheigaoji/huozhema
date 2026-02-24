/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronLeft, X, Smartphone, FileText } from 'lucide-react';
import { MOCK_ARTICLES, NAV_ITEMS, Article } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'3D' | 'P3'>('3D');
  const [activeNav, setActiveNav] = useState('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [phone, setPhone] = useState('');

  // Handle hardware back button if needed, or just browser back
  useEffect(() => {
    const handlePopState = () => {
      if (selectedArticle) {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedArticle]);

  const openArticle = (article: Article) => {
    setSelectedArticle(article);
    window.history.pushState({ articleId: article.id }, '');
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    window.history.back();
  };

  const renderHome = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-primary text-white p-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-primary font-bold text-xl">Z</span>
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight">中大多</h1>
            <p className="text-[10px] opacity-80">m19.55126.cn</p>
          </div>
        </div>
        <div className="text-xs opacity-80">m19.55126.cn</div>
      </div>

      {/* Banner */}
      <div className="relative aspect-[16/7] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/lottery/800/350" 
          alt="Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/90 to-transparent flex flex-col justify-center px-6">
          <h2 className="text-2xl font-bold text-orange-600">赏付费内容</h2>
          <p className="text-xl font-bold text-orange-600">省时省心中大多</p>
        </div>
        <div className="absolute right-4 bottom-2 w-24 h-24">
           <img src="https://img.icons8.com/color/96/maneki-neko.png" alt="Lucky Cat" className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b border-gray-100">
        <button 
          onClick={() => setActiveTab('3D')}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${activeTab === '3D' ? 'text-primary' : 'text-gray-500'}`}
        >
          福彩3D
          {activeTab === '3D' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary" />}
        </button>
        <button 
          onClick={() => setActiveTab('P3')}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${activeTab === 'P3' ? 'text-primary' : 'text-gray-500'}`}
        >
          排列三
          {activeTab === 'P3' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary" />}
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-3 bg-gray-50">
        <div className="flex gap-2">
          <div className="flex-1 bg-white border border-primary/30 rounded flex items-center px-3">
            <Search size={16} className="text-primary/50 mr-2" />
            <input 
              type="text" 
              placeholder="请输入您购买预测的手机号可查看内容" 
              className="flex-1 py-2 text-xs outline-none"
            />
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded text-sm font-medium">搜索</button>
        </div>
      </div>

      {/* Article List */}
      <div className="bg-white">
        {MOCK_ARTICLES.filter(a => a.type === activeTab).map((article) => (
          <div 
            key={article.id} 
            onClick={() => openArticle(article)}
            className="p-4 border-b border-gray-50 active:bg-gray-50 transition-colors cursor-pointer"
          >
            <h3 className="text-[15px] font-bold leading-snug mb-3 text-gray-900">{article.title}</h3>
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-gray-400">发布:{article.publishTime}</span>
              <span className="text-lg font-bold text-red-500">
                <span className="text-xs font-medium mr-0.5">¥</span>
                {article.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderArticleDetail = (article: Article) => (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-white z-20 overflow-y-auto pb-24"
    >
      <div className="sticky top-0 bg-white border-b border-gray-100 p-3 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <button onClick={closeArticle} className="p-1">
            <ChevronLeft size={24} className="text-gray-600" />
          </button>
          <h2 className="font-bold text-gray-800">购买文章</h2>
        </div>
        <button 
          onClick={() => {
            setActiveNav('purchased');
            setSelectedArticle(null);
          }}
          className="text-[10px] text-[#26a69a] flex items-center gap-1 border border-[#26a69a]/30 px-2 py-1 rounded bg-[#e0f2f1]"
        >
          <FileText size={12} />
          已购文章
        </button>
      </div>

      <div className="p-4">
        <h1 className="text-lg font-bold leading-tight mb-2 text-gray-900">{article.title}</h1>
        <p className="text-xs text-gray-400 mb-6">发布时间:{article.publishTime}</p>

        <div className="bg-white border border-gray-100 rounded-lg p-4 card-shadow">
          <div className="space-y-4 text-sm text-gray-600">
            {article.history.map((h, i) => (
              <div key={i} className="flex flex-col gap-1">
                <p>第{h.period}期 {article.type}推荐：{h.content}</p>
                <p className={h.isCorrect ? 'text-red-500' : 'text-gray-400'}>{h.result}{h.isCorrect ? '对' : '错'}</p>
              </div>
            ))}
            
            <div className="pt-4 border-t border-dashed border-gray-200">
              <p className="font-bold text-gray-800">
                第2026045期 {article.type}推荐：{article.title.split('：')[1]}
                <span className="text-red-500 ml-1">【付费完成后即可查看完整内容】</span>
              </p>
            </div>

            <div className="text-[10px] text-gray-400 leading-relaxed pt-4">
              <p>========================</p>
              <p>免责说明：本店所有内容均为牛人个人兴趣与观点，意在交流与探讨，仅供参考，所有付费全凭个人意愿，谨慎支付不包中不退款。仅作为作者辛苦费，不做任何凭证，所有作者不承担任何法律责任，彩神 无神，不准莫怪，谢谢！禁止用本店的内容参与赌博等违法行为。此声明可作呈堂免责证据。</p>
              <p>========================</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex flex-col items-center max-w-[500px] mx-auto z-30">
        <div className="flex gap-4 mb-1">
          <span className="text-xl animate-bounce">👇</span>
          <span className="text-xl animate-bounce" style={{ animationDelay: '0.1s' }}>👇</span>
          <span className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>👇</span>
        </div>
        <button 
          onClick={() => setShowPaymentModal(true)}
          className="w-full bg-[#1e88e5] text-white py-3.5 rounded-full font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-transform text-sm"
        >
          点击限免获取专家一手资料
        </button>
      </div>
    </motion.div>
  );

  const renderPurchased = () => (
    <div className="pb-20">
      <div className="bg-white p-4 border-b border-gray-100 sticky top-0 z-10">
        <h2 className="text-center font-bold text-lg relative">
          已购文章
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full"></div>
        </h2>
      </div>

      <div className="p-3 bg-gray-50">
        <div className="flex gap-2">
          <div className="flex-1 bg-white border border-primary/30 rounded flex items-center px-3">
            <Search size={16} className="text-primary/50 mr-2" />
            <input 
              type="text" 
              placeholder="请输入您购买预测的手机号可查看历史" 
              className="flex-1 py-2 text-xs outline-none"
            />
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded text-sm font-medium">搜索</button>
        </div>
      </div>

      <div className="bg-gray-50 py-12 flex flex-col items-center justify-center text-gray-400">
        <p className="text-xs mb-8">若无最新购买文章，请手动点击搜索或 <span className="text-red-500 cursor-pointer">点击刷新页面</span></p>
        <div className="w-48 h-48 opacity-50 mb-4">
          <img src="https://img.icons8.com/bubbles/200/empty-box.png" alt="Empty" className="w-full h-full object-contain" />
        </div>
        <p className="text-xs">该手机号暂未查询到任何购买文章 ~</p>
      </div>
    </div>
  );

  const renderService = () => (
    <div className="pb-20">
      <div className="bg-white border-b border-gray-100 p-3 flex items-center sticky top-0 z-10">
        <button onClick={() => setActiveNav('home')} className="p-1">
          <ChevronLeft size={24} />
        </button>
        <h2 className="font-bold ml-2">客服</h2>
      </div>

      <div className="p-8 flex flex-col items-center">
        <div className="w-full max-w-xs bg-white rounded-xl shadow-xl overflow-hidden border border-orange-100">
          <div className="bg-orange-100 p-3 flex items-center justify-center gap-4">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <h3 className="font-bold text-orange-800">客服QQ</h3>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div className="p-8 flex flex-col items-center gap-6">
            <div className="w-48 h-48 border-4 border-orange-200 p-2 rounded-lg">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=QQ:3958305669" 
                alt="QR Code" 
                className="w-full h-full"
              />
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400 mb-1">添加专属客服QQ号：</p>
              <p className="text-2xl font-bold text-gray-800">3958305669</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <AnimatePresence mode="wait">
        {activeNav === 'home' && <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderHome()}</motion.div>}
        {activeNav === 'recommend' && <motion.div key="recommend" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderHome()}</motion.div>}
        {activeNav === 'purchased' && <motion.div key="purchased" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderPurchased()}</motion.div>}
        {activeNav === 'service' && <motion.div key="service" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderService()}</motion.div>}
      </AnimatePresence>

      <AnimatePresence>
        {selectedArticle && renderArticleDetail(selectedArticle)}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="absolute right-3 top-3 text-gray-300 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="p-6 flex flex-col items-center">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
                  <Smartphone className="text-emerald-500" size={28} />
                </div>
                <h3 className="text-base font-bold mb-3 text-gray-800">请填写手机号</h3>
                <p className="text-[11px] text-gray-500 text-center mb-6 leading-relaxed px-2">
                  请输入您当前正在使用的手机号，该手机号用于购买成功后在已购文章中查询购买的文章详情，<span className="text-red-500">查看您购买的历史预测文章</span>，请仔细输入手机号
                </p>

                <div className="w-full flex items-center bg-gray-100 rounded-xl px-4 py-3.5 mb-6 border border-gray-200/50">
                  <span className="text-sm font-bold text-gray-600 border-r border-gray-300 pr-3 mr-3">+86</span>
                  <input 
                    type="tel" 
                    placeholder="请输入手机号" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-400"
                  />
                </div>

                <button className="w-full bg-[#6389f2] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-transform text-sm">
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-[#6389f2] font-bold text-[9px]">支</span>
                  </div>
                  支付 支付宝 {selectedArticle?.price} 元
                </button>
                <p className="text-[10px] text-red-400 mt-4">* 支付成功后可在已购文章中输入手机号查询</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around py-2 z-10 max-w-[500px] mx-auto">
        {NAV_ITEMS.map((item) => (
          <button 
            key={item.id}
            onClick={() => {
              setActiveNav(item.id);
              setSelectedArticle(null);
            }}
            className={`flex flex-col items-center gap-1 transition-colors ${activeNav === item.id ? 'text-primary' : 'text-gray-400'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
