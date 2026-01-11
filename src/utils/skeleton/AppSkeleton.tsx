import { useEffect, useCallback, useState } from "react";
import Skeleton from "react-loading-skeleton";
import type { CountProps, HeadingProps, TextSkeletonProps } from "./type";


const AppSkeleton = () => {


  const TextSkeleton = useCallback(({ text, delay = 1500 }: TextSkeletonProps) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setIsLoading(false), delay);
      return () => clearTimeout(timer);
    }, [delay]);

    return <span>{isLoading ? <Skeleton /> : text}</span>;
  }, []);

  const AppInputSkeleton = useCallback(({ count = 1 }: CountProps) => {
    return (
      <Skeleton
        width="100%"
        height={40}
        count={count}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      />
    );
  }, []);

  const AppButtonSkeleton = useCallback(({ count = 1 }: CountProps) => {
    return (
      <Skeleton
        width="100%"
        height={35}
        borderRadius={50}
        count={count}
        style={{ display: "flex", flexDirection: "column", gap: "5px" }}
      />
    );
  }, []);

  const AppButtonSkeletonRow = useCallback(({ count = 1 }: CountProps) => {
    return (
      <Skeleton
        width="100%"
        height={35}
        borderRadius={50}
        count={count}
        style={{ display: "flex", flexDirection: "row", gap: "2px" }}
      />
    );
  }, []);

  const AppTextSkeleton = useCallback(({ count = 1 }: CountProps) => {
    return (
      <>
        <Skeleton width="100%" height={15} count={count} />
        <Skeleton width="50%" height={15} />
      </>
    );
  }, []);

  const AppTextSingleLineSkeleton = useCallback(({ count = 1 }: CountProps) => {
    return <Skeleton width="80%" height={15} count={count} />;
  }, []);

  const AppHeadingSkeleton = useCallback(
    ({ count = 1, width = "50%" }: HeadingProps) => {
      return <Skeleton width={width} height="100%" count={count} />;
    },
    []
  );

  const AppAvatarSkeleton = useCallback(({ count = 1 }: CountProps) => {
    return <Skeleton className="!w-15 !h-15" count={count} borderRadius="50px" />;
  }, []);

  return {
    TextSkeleton,
    AppButtonSkeleton,
    AppInputSkeleton,
    AppTextSkeleton,
    AppTextSingleLineSkeleton,
    AppHeadingSkeleton,
    AppAvatarSkeleton,
    AppButtonSkeletonRow,
  };
};

export default AppSkeleton;
