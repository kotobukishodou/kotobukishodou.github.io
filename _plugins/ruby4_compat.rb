# Ruby 4.0で削除されたtaint関連メソッドを、旧Liquid向けに補う。
class Object
  unless method_defined?(:tainted?)
    def tainted?
      false
    end
  end

  unless method_defined?(:untaint)
    def untaint
      self
    end
  end
end
