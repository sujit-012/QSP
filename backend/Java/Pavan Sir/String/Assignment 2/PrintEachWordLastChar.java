class PrintEachWordLastChar 
{
	public static void main(String[] args) 
	{
		String str = "java is programming language hello world welcome to java";
		print(str);
	}
	
	public static void print(String str)
	{
		str = str + " ";
		String word = "";
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word = word + ch;
			}
			else
			{
				System.out.println(word.charAt(word.length() - 1));
				word = "";
			}
		}
	}
}
