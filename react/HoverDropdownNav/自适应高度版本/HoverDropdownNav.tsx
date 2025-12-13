import React, { useState, useRef, useEffect } from 'react';
import './HoverDropdownNav.css';

// 菜单数据类型定义
interface SubMenuItem {
  id: string;
  title: string;
  description?: string;
  icon?: string;
}

interface MenuItem {
  id: string;
  label: string;
  subItems: SubMenuItem[];
}

interface HoverNavProps {
  menuItems: MenuItem[];
}

const HoverDropdownNav: React.FC<HoverNavProps> = ({ menuItems }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [dropdownHeight, setDropdownHeight] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // 使用 ResizeObserver 监听内容高度变化
  useEffect(() => {
    if (contentRef.current && isDropdownVisible && activeIndex !== null) {
      // 清理之前的观察器
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }

      // 创建新的 ResizeObserver
      resizeObserverRef.current = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const height = entry.contentRect.height;
          if (height > 0) {
            setDropdownHeight(height);
          }
        }
      });

      // 开始观察
      resizeObserverRef.current.observe(contentRef.current);

      // 立即计算一次高度（作为备用方案）
      requestAnimationFrame(() => {
        if (contentRef.current) {
          const height = contentRef.current.scrollHeight;
          if (height > 0) {
            setDropdownHeight(height);
          }
        }
      });
    } else {
      // 当不可见时，清理观察器
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
    }

    // 清理函数
    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
    };
  }, [activeIndex, isDropdownVisible]);

  // 处理鼠标进入主菜单
  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // 判断滑动方向
    if (activeIndex !== null) {
      setDirection(index > activeIndex ? 'right' : 'left');
    }

    setPrevIndex(activeIndex);
    setActiveIndex(index);
    
    if (!isDropdownVisible) {
      setIsDropdownVisible(true);
    }
  };

  // 处理鼠标离开
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsDropdownVisible(false);
      // 延迟重置索引，让关闭动画完成
      setTimeout(() => {
        setActiveIndex(null);
        setPrevIndex(null);
      }, 300);
    }, 200);
  };

  // 处理浮层悬停
  const handleDropdownEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // 清理定时器
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // 计算浮层宽度
  const getDropdownWidth = () => {
    if (activeIndex === null) return 0;
    const subItemsCount = menuItems[activeIndex]?.subItems.length || 0;
    return Math.min(subItemsCount * 200 + 40, 800);
  };

  return (
    <div className="hover-nav-container">
      {/* 主导航栏 */}
      <header className="hover-nav-header">
        <nav className="nav-menu">
          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className={`nav-item ${activeIndex === index ? 'active' : ''}`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              {item.label}
            </div>
          ))}
        </nav>
      </header>

      {/* 悬浮菜单浮层 */}
      <div
        ref={dropdownRef}
        className={`dropdown-overlay ${isDropdownVisible ? 'visible' : ''}`}
        onMouseEnter={handleDropdownEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          width: `${getDropdownWidth()}px`,
          height: isDropdownVisible ? `${dropdownHeight}px` : '0px',
        }}
      >
        <div 
          ref={contentRef}
          className="dropdown-content"
        >
          {activeIndex !== null && menuItems[activeIndex] && (
            <div
              key={`content-${activeIndex}`}
              className={`dropdown-panel ${direction === 'right' ? 'slide-from-right' : 'slide-from-left'}`}
            >
              {menuItems[activeIndex].subItems.map((subItem) => (
                <div key={subItem.id} className="sub-menu-item">
                  {subItem.icon && (
                    <div className="sub-item-icon">{subItem.icon}</div>
                  )}
                  <div className="sub-item-content">
                    <h3 className="sub-item-title">{subItem.title}</h3>
                    {subItem.description && (
                      <p className="sub-item-desc">{subItem.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HoverDropdownNav;

