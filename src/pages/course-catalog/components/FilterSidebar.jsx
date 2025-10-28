import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFiltersChange, onClearFilters, isOpen, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (category, value, checked) => {
    const newFilters = { ...localFilters };
    
    if (checked) {
      newFilters[category] = [...(newFilters?.[category] || []), value];
    } else {
      newFilters[category] = (newFilters?.[category] || [])?.filter(item => item !== value);
    }
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceChange = (field, value) => {
    const newFilters = {
      ...localFilters,
      priceRange: {
        ...localFilters?.priceRange,
        [field]: value
      }
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const filterSections = [
    {
      title: "Skill Level",
      key: "difficulty",
      options: [
        { value: "Beginner", label: "Beginner", count: 45 },
        { value: "Intermediate", label: "Intermediate", count: 32 },
        { value: "Advanced", label: "Advanced", count: 18 }
      ]
    },
    {
      title: "Category",
      key: "category",
      options: [
        { value: "Web Development", label: "Web Development", count: 28 },
        { value: "Data Science", label: "Data Science", count: 22 },
        { value: "Mobile Development", label: "Mobile Development", count: 15 },
        { value: "DevOps", label: "DevOps", count: 12 },
        { value: "Machine Learning", label: "Machine Learning", count: 18 }
      ]
    },
    {
      title: "Duration",
      key: "duration",
      options: [
        { value: "0-5", label: "Under 5 hours", count: 15 },
        { value: "5-20", label: "5-20 hours", count: 35 },
        { value: "20-50", label: "20-50 hours", count: 28 },
        { value: "50+", label: "50+ hours", count: 17 }
      ]
    },
    {
      title: "Technologies",
      key: "technologies",
      options: [
        { value: "React", label: "React", count: 25 },
        { value: "Python", label: "Python", count: 30 },
        { value: "JavaScript", label: "JavaScript", count: 40 },
        { value: "Node.js", label: "Node.js", count: 20 },
        { value: "Java", label: "Java", count: 18 },
        { value: "AWS", label: "AWS", count: 15 }
      ]
    },
    {
      title: "Features",
      key: "features",
      options: [
        { value: "Certificate", label: "Certificate Included", count: 65 },
        { value: "Projects", label: "Hands-on Projects", count: 52 },
        { value: "Lifetime", label: "Lifetime Access", count: 48 },
        { value: "Mobile", label: "Mobile Friendly", count: 70 }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Filter Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto z-50 lg:z-auto
        w-80 lg:w-full bg-card border-r lg:border-r-0 lg:border border-border
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border lg:border-b-0">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="lg:hidden"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Price Range */}
        <div className="p-6 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">Price Range</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={localFilters?.priceRange?.free || false}
                onChange={(e) => handleFilterChange('priceRange', 'free', e?.target?.checked)}
                label="Free Courses"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={localFilters?.priceRange?.min || ''}
                onChange={(e) => handlePriceChange('min', e?.target?.value)}
                className="text-sm"
              />
              <Input
                type="number"
                placeholder="Max"
                value={localFilters?.priceRange?.max || ''}
                onChange={(e) => handlePriceChange('max', e?.target?.value)}
                className="text-sm"
              />
            </div>
          </div>
        </div>

        {/* Filter Sections */}
        {filterSections?.map((section) => (
          <div key={section?.key} className="p-6 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">{section?.title}</h3>
            <div className="space-y-3">
              {section?.options?.map((option) => (
                <div key={option?.value} className="flex items-center justify-between">
                  <Checkbox
                    checked={localFilters?.[section?.key]?.includes(option?.value) || false}
                    onChange={(e) => handleFilterChange(section?.key, option?.value, e?.target?.checked)}
                    label={option?.label}
                    className="flex-1"
                  />
                  <span className="text-xs text-muted-foreground ml-2">
                    ({option?.count})
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Apply Filters Button (Mobile) */}
        <div className="p-6 lg:hidden">
          <Button
            variant="default"
            fullWidth
            onClick={onToggle}
            className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;