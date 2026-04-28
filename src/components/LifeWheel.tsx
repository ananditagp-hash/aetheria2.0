import React, { useMemo, useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { LIFE_AREAS, LifeAreaId } from '../constants';
import { motion } from 'motion/react';

interface LifeWheelProps {
  scores: Record<LifeAreaId, number>;
  onAreaClick?: (areaId: LifeAreaId) => void;
  size?: number;
}

export const LifeWheel: React.FC<LifeWheelProps> = ({ scores, onAreaClick, size = 400 }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const margin = 20;
  const radius = size / 2 - margin;

  const data = useMemo(() => {
    return LIFE_AREAS.map((area, i) => ({
      ...area,
      score: scores[area.id] || 0,
    }));
  }, [scores]);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const g = svg.append('g')
      .attr('transform', `translate(${size / 2}, ${size / 2})`);

    const arc = d3.arc<any>()
      .innerRadius(0)
      .outerRadius(d => (d.score / 10) * radius)
      .startAngle((d, i) => (i * 2 * Math.PI) / 12)
      .endAngle((d, i) => ((i + 1) * 2 * Math.PI) / 12)
      .padAngle(0.02)
      .cornerRadius(4);

    const fullArc = d3.arc<any>()
      .innerRadius(0)
      .outerRadius(radius)
      .startAngle((d, i) => (i * 2 * Math.PI) / 12)
      .endAngle((d, i) => ((i + 1) * 2 * Math.PI) / 12)
      .padAngle(0.02);

    // Background Guides
    g.selectAll('.bg-arc')
      .data(data)
      .enter()
      .append('path')
      .attr('class', 'bg-arc')
      .attr('d', fullArc)
      .attr('fill', 'rgba(255, 255, 255, 0.03)')
      .attr('stroke', 'rgba(255, 255, 255, 0.1)')
      .attr('stroke-width', 1);

    // Grid circles
    for (let i = 1; i <= 10; i++) {
        g.append('circle')
            .attr('r', (i / 10) * radius)
            .attr('fill', 'none')
            .attr('stroke', 'rgba(255, 255, 255, 0.05)')
            .attr('stroke-dasharray', '2,2');
    }

    // Segments
    const segments = g.selectAll('.segment')
      .data(data)
      .enter()
      .append('g')
      .attr('class', 'segment')
      .style('cursor', 'pointer')
      .on('click', (event, d) => onAreaClick?.(d.id))
      .on('mouseenter', function(event, d) {
        d3.select(this).select('path')
          .transition().duration(200)
          .attr('opacity', 1)
          .attr('transform', 'scale(1.05)');
        
        g.append('text')
          .attr('class', 'hover-label')
          .attr('x', 0)
          .attr('y', 0)
          .attr('text-anchor', 'middle')
          .attr('dy', '0.35em')
          .attr('fill', d.color)
          .style('font-size', '12px')
          .style('font-weight', '500')
          .style('letter-spacing', '0.1em')
          .text(d.label.toUpperCase());
      })
      .on('mouseleave', function() {
        d3.select(this).select('path')
          .transition().duration(200)
          .attr('opacity', 0.8)
          .attr('transform', 'scale(1)');
        
        g.selectAll('.hover-label').remove();
      });

    segments.append('path')
      .attr('d', arc)
      .attr('fill', d => d.color)
      .attr('opacity', 0.8)
      .style('filter', 'drop-shadow(0 0 8px rgba(0,0,0,0.3))')
      .transition()
      .duration(1000)
      .attrTween('d', function(d) {
        const i = d3.interpolate({ score: 0 }, d);
        return function(t) { return arc(i(t)); };
      });

    // Icons or Labels (optional, adding icons for center of arcs)
    segments.each(function(d, i) {
        const centroid = arc.centroid({
            ...d,
            score: Math.max(d.score, 5) // Position icons at least halfway out
        });
        
        // We can't easily put React Lucide icons inside D3 SVG directly without portal or complex stuff
        // Let's just use text for now or simple circles
        d3.select(this).append('circle')
            .attr('cx', centroid[0])
            .attr('cy', centroid[1])
            .attr('r', 4)
            .attr('fill', 'white')
            .attr('opacity', 0.5);
    });

  }, [data, radius, size, onAreaClick]);

  return (
    <div className="relative flex justify-center items-center" id="life-wheel-container">
      <svg ref={svgRef} width={size} height={size} />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center flex-col shadow-inner">
            <span className="text-[10px] uppercase tracking-widest text-white/50">Core</span>
        </div>
      </div>
    </div>
  );
};
